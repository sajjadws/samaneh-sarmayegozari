"use client";

import { useEffect, useState } from "react";

import SearchTable from "@/components/search-table";
import { Suspense } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { useSearchParams } from "next/navigation";
import { UrlCombobox } from "./Combobox-fillter";
import UrlRangeFilter from "./UrlRangeFilter";
import { IconTrash } from "@tabler/icons-react";
import { useRouter, usePathname } from "next/navigation";
import { getProjectsWithFilter } from "../actions/get-projects";

// const projectStatuses = [
//   { label: "در مرحله برنامه‌ریزی", value: "planning" },
//   { label: "در حال آماده‌سازی", value: "preparing" },
//   { label: "در حال اجرا", value: "in_progress" },
//   { label: "بخشی از پروژه اجراشده", value: "partially_completed" },
// ];

const amountOptions = [
  { label: "همه مبالغ", value: "all" },
  { label: "کمتر از 100 میلیون تومان", value: "under_100_million" },
  { label: "100 تا 500 میلیون تومان", value: "100_to_500_million" },
  { label: "500 میلیون تا 1 میلیارد", value: "500_million_to_1_billion" },
  { label: "بیشتر از 1 میلیارد", value: "over_1_billion" },
];

export default function ProjectsFilters({ setData, projectStatuses: projectStatusOptions }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const projectStatuses = Object.entries(projectStatusOptions).map(([status, option]) => ({
    label: option.label,
    value: status,
  }));

  const [search, setSearch] = useState(searchParams.get("name") ?? "");
  const [filters, setFilters] = useState({
    status: "",
    amount: "",
    startDate: "",
    endDate: "",
  });

  const clearFilters = () => {
    setFilters({
      status: "",
      amount: "",
      startDate: "",
      endDate: "",
    });

    setSearch("");

    router.replace(pathname);
  };

  useEffect(() => {
    const getData = async () => {
      const res = await getProjectsWithFilter(search);
      console.log("res", res);
      console.log("search: >>", search);

      if (res?.ok) {
        setData(res.data);
      }
    };

    getData();
  }, [searchParams]);

  return (
    <div className="explorer-filters bg-on-primary-color radius-all-large postion-absolute d-flex align-items-strech justify-content-space-between bottom-0 w-90 gap-4 px-8 py-6">
      <div className="explorer-filter-item h-100">
        <Suspense className="h-100">
          <SearchTable query={search} queryTitle="name" debounce={1000} onChange={(value) => setSearch(value)} />
        </Suspense>
      </div>

      <div className="explorer-filter-item h-100">
        <Suspense className="h-100">
          <UrlCombobox options={projectStatuses} queryKey="status" placeholder="وضعیت پروژه" />
        </Suspense>
      </div>

      <div className="explorer-filter-item d-flex align-items-center h-100 gap-2">
        <UrlRangeFilter fromKey="targetAmountFrom" toKey="targetAmountTo" title="مبلغ هدف" />
      </div>

      <div className="explorer-filter-item h-100">
        <Suspense className="h-100">
          <UrlCombobox options={amountOptions} queryKey="status" placeholder="مبلغ تأمین شده" className="" />
        </Suspense>
      </div>

      <Button
        onClick={clearFilters}
        size="icon-sm"
        className="bg-primary-color radius-all-small on-primary-color d-flex justify-content-center align-self-center w-100 px-3 py-2"
      >
        <IconTrash />
      </Button>
    </div>
  );
}
