import type { UploadResult } from "@/lib/types";
import { uploadFile } from "./client";

export function uploadProfilePhoto(
  formData: FormData,
  token: string,
): Promise<UploadResult> {
  return uploadFile<UploadResult>("/api/admin/upload/profile", formData, token);
}

export function uploadProjectCover(
  formData: FormData,
  token: string,
): Promise<UploadResult> {
  return uploadFile<UploadResult>(
    "/api/admin/upload/project-cover",
    formData,
    token,
  );
}

export function uploadProjectScreenshots(
  formData: FormData,
  token: string,
): Promise<UploadResult> {
  return uploadFile<UploadResult>(
    "/api/admin/upload/project-screenshots",
    formData,
    token,
  );
}

export function uploadResume(
  formData: FormData,
  token: string,
): Promise<UploadResult> {
  return uploadFile<UploadResult>("/api/admin/upload/resume", formData, token);
}

export function uploadCertificate(
  formData: FormData,
  token: string,
): Promise<UploadResult> {
  return uploadFile<UploadResult>(
    "/api/admin/upload/certificate",
    formData,
    token,
  );
}
