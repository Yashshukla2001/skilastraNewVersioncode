import type { Project } from "./types";

/**
 * PROJECTS
 * --------
 * Student projects with a write-up page each. Only list builder names with permission.
 */
export const projects: Project[] = [];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
