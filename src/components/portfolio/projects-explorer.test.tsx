import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectsExplorer } from "./projects-explorer";
import type { ProjectRecord } from "@/lib/types";

function project(index: number, category = "Web"): ProjectRecord {
  return {
    _id: `project-${index}`,
    slug: `project-${index}`,
    title: `Project ${index}`,
    shortDescription: "A short description of the project.",
    coverImage: "",
    technologies: index % 2 === 0 ? ["React"] : ["Express"],
    category,
    createdAt: new Date(2026, 0, index).toISOString(),
  } as unknown as ProjectRecord;
}

describe("ProjectsExplorer", () => {
  it("filters by search text and category", () => {
    render(
      <ProjectsExplorer
        projects={[
          { ...project(1), title: "Alpha Dashboard", category: "Web" },
          { ...project(2), title: "Beta API", category: "Backend" },
        ]}
      />,
    );

    expect(screen.getAllByRole("article")).toHaveLength(2);

    fireEvent.change(screen.getByLabelText("Search"), {
      target: { value: "Alpha" },
    });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Alpha Dashboard")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Search"), {
      target: { value: "" },
    });
    fireEvent.change(screen.getByLabelText("Category"), {
      target: { value: "Backend" },
    });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Beta API")).toBeTruthy();
  });

  it("shows a load-more button and reveals the remaining projects", () => {
    render(
      <ProjectsExplorer
        projects={Array.from({ length: 12 }, (_, index) => project(index))}
      />,
    );

    expect(screen.getAllByRole("article")).toHaveLength(9);

    fireEvent.click(
      screen.getByRole("button", { name: /load more projects/i }),
    );
    expect(screen.getAllByRole("article")).toHaveLength(12);
  });

  it("shows an empty state when no project matches", () => {
    render(
      <ProjectsExplorer
        projects={[{ ...project(1), title: "Alpha Dashboard" }]}
      />,
    );

    fireEvent.change(screen.getByLabelText("Search"), {
      target: { value: "Missing" },
    });
    expect(screen.getByText("No projects found")).toBeTruthy();
  });
});
