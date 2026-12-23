import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { CategorySummary } from "../../data/Transaction";
import { PlotlyPie, plotlyDataFromSummary } from "../PlotlyPie";

function setup(summary: CategorySummary[]) {
  const props = {
    summary: summary,
  };

  render(<PlotlyPie {...props} />);

  return {
    props,
  };
}

test("plotyDataForSummary should determine totals, values", () => {
  const summary: CategorySummary[] = [
    { category_id: "1", category_name: "A", subcategory: "Other", total: -3.5 },
    { category_id: "2", category_name: "B", subcategory: "Other", total: -2.1 },
    { category_id: "3", category_name: "C", subcategory: "Other", total: -0.4 },
    { category_id: "4", category_name: "D", subcategory: "Other", total: 0.4 },
    {
      category_id: "5",
      category_name: "E",
      subcategory: "Other",
      total: -0.001,
    },
    {
      category_id: "6",
      category_name: "F",
      subcategory: "Other",
      total: -0.001,
    },
  ];
  const res = plotlyDataFromSummary(summary) as Plotly.PlotData;
  expect(res.values).toEqual([3.5, 2.1, 0.4, 0.002]);
  expect(res.labels).toEqual(["A", "B", "C", "Other"]);
});

test("PlotlyPie should render self and subcomponents", () => {
  setup([]);

  expect(screen.getByTestId("plotly")).toBeTruthy();
});
