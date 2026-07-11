"use client";

import { useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FileBreadcrumb } from "./FileBreadcrumb";
import { FileTable } from "./FileTable";
import { FileEditor } from "./FileEditor";
import { CreateFolderModal } from "./CreateFolderModal";
import { RenameModal } from "./RenameModal";
import { DeleteConfirmModal } from "./DeleteConfirmModal";
import { FileUpload } from "./FileUpload";

interface FileManagerProps {
  serverId: string;
}

type ModalState =
  | { type: "none" }
  | { type: "edit"; fileName: string }
  | { type: "createFolder" }
  | { type: "rename"; fileName: string }
  | { type: "delete"; fileName: string; isFile: boolean }
  | { type: "download"; fileName: string };

export function FileManager({ serverId }: FileManagerProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [directory, setDirectory] = useState("/");
  const [modal, setModal] = useState<ModalState>({ type: "none" });

  const invalidate = useCallback(() => {
    qc.invalidateQueries({ queryKey: ["files", serverId, directory] });
  }, [qc, serverId, directory]);

  const handleNavigate = useCallback((dir: string) => {
    if (dir === "..") {
      const parent = directory === "/" ? "/" : directory.substring(0, directory.lastIndexOf("/")) || "/";
      setDirectory(parent);
    } else {
      const newDir = directory === "/" ? `/${dir}` : `${directory}/${dir}`;
      setDirectory(newDir);
    }
  }, [directory]);

  const handleEdit = useCallback((fileName: string) => {
    setModal({ type: "edit", fileName });
  }, []);

  const handleRename = useCallback((fileName: string) => {
    setModal({ type: "rename", fileName });
  }, []);

  const handleDelete = useCallback((fileName: string, isFile: boolean) => {
    setModal({ type: "delete", fileName, isFile });
  }, []);

  const handleDownload = useCallback((fileName: string) => {
    const filePath = directory === "/" ? `/${fileName}` : `${directory}/${fileName}`;
    const panelUrl = process.env.NEXT_PUBLIC_PANEL_URL || "";
    const downloadUrl = `${panelUrl}/api/client/servers/${serverId}/files/download?file=${encodeURIComponent(filePath)}`;
    window.open(downloadUrl, "_blank");
  }, [serverId, directory]);

  const closeModal = useCallback(() => setModal({ type: "none" }), []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-text-primary">{t("files.title")}</h2>
        </div>
        <div className="flex items-center gap-2">
          <FileUpload
            serverId={serverId}
            directory={directory}
            onUploaded={invalidate}
          />
          <button
            onClick={() => setModal({ type: "createFolder" })}
            className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 4v16m8-8H4" />
            </svg>
            {t("files.createFolder")}
          </button>
        </div>
      </div>

      <FileBreadcrumb path={directory} onNavigate={setDirectory} />

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <FileTable
          serverId={serverId}
          directory={directory}
          onNavigate={handleNavigate}
          onEdit={handleEdit}
          onRename={handleRename}
          onDelete={(name, isFile) => handleDelete(name, isFile ?? false)}
          onDownload={handleDownload}
        />
      </div>

      {modal.type === "edit" && (
        <FileEditor
          serverId={serverId}
          directory={directory}
          fileName={modal.fileName}
          onClose={closeModal}
          onSaved={() => { closeModal(); invalidate(); }}
        />
      )}

      {modal.type === "createFolder" && (
        <CreateFolderModal
          serverId={serverId}
          directory={directory}
          onClose={closeModal}
          onCreated={() => { closeModal(); invalidate(); }}
        />
      )}

      {modal.type === "rename" && (
        <RenameModal
          serverId={serverId}
          directory={directory}
          oldName={modal.fileName}
          onClose={closeModal}
          onRenamed={() => { closeModal(); invalidate(); }}
        />
      )}

      {modal.type === "delete" && (
        <DeleteConfirmModal
          serverId={serverId}
          directory={directory}
          fileName={modal.fileName}
          isFile={modal.isFile}
          onClose={closeModal}
          onDeleted={() => { closeModal(); invalidate(); }}
        />
      )}
    </div>
  );
}
