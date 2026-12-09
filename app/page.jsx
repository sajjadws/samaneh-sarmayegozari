"use client";
import { Button, DataTable, Modal, PageHeader } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import { Suspense, useState } from "react";

const columnHelper = createColumnHelper();

const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "First Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: () => <span>Last Name</span>,
    cell: (info) => <i>{info.getValue()}</i>,
  }),
  columnHelper.accessor((row) => Number(row.age), {
    id: "age",
    header: "Age",
    cell: (info) => info.renderValue(),
  }),
  columnHelper.accessor("visits", {
    header: "Visits",
  }),
  columnHelper.accessor("status", {
    header: "Status",
  }),
  columnHelper.accessor("progress", {
    header: "Profile Progress",
  }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
  // columnHelper.accessor("progress", {
  //   header: "Profile Progress",
  // }),
]);

const testData = [
  {
    firstName: "start",
    lastName: "Bakker",
    age: "33",
    status: "closed",
    progress: 916,
  },
  {
    firstName: "Ava",
    lastName: "Rossi",
    age: "10",
    status: "active",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Zara",
    lastName: "Larsen",
    age: "11",
    status: "closed",
    progress: 432,
  },
  {
    firstName: "Zara",
    lastName: "Andersen",
    age: "22",
    status: "active",
    progress: 333,
  },
  {
    firstName: "Lucas",
    lastName: "Costa",
    age: "10",
    status: "pending",
    progress: 88,
  },
  {
    firstName: "Liam",
    lastName: "Dupont",
    age: "22",
    status: "closed",
    progress: 638,
  },
  {
    firstName: "Ines",
    lastName: "Larsen",
    age: "23",
    status: "active",
    progress: 851,
  },
  {
    firstName: "Sofia",
    lastName: "Okafor",
    age: "101",
    status: "closed",
    progress: 87,
  },
  {
    firstName: "Noah",
    lastName: "Okafor",
    age: "14",
    status: "pending",
    progress: 916,
  },
  {
    firstName: "Lucas",
    lastName: "Haddad",
    age: "11",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Ruby",
    lastName: "Dupont",
    age: "55",
    status: "pending",
    progress: 672,
  },
  {
    firstName: "Emma",
    lastName: "Rossi",
    age: "11",
    status: "closed",
    progress: 104,
  },
  {
    firstName: "Nora",
    lastName: "Nakamura",
    age: "14",
    status: "pending",
    progress: 20,
  },
  {
    firstName: "Liam",
    lastName: "Bakker",
    age: "33",
    status: "active",
    progress: 574,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "10",
    status: "closed",
    progress: 804,
  },
  {
    firstName: "Milan",
    lastName: "Nakamura",
    age: "33",
    status: "pending",
    progress: 818,
  },
  {
    firstName: "Olivia",
    lastName: "Muller",
    age: "22",
    status: "closed",
    progress: 741,
  },
  {
    firstName: "Milan",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "33",
    status: "closed",
    progress: 916,
  },
  {
    firstName: "Ava",
    lastName: "Rossi",
    age: "10",
    status: "active",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Zara",
    lastName: "Larsen",
    age: "11",
    status: "closed",
    progress: 432,
  },
  {
    firstName: "Zara",
    lastName: "Andersen",
    age: "22",
    status: "active",
    progress: 333,
  },
  {
    firstName: "Lucas",
    lastName: "Costa",
    age: "10",
    status: "pending",
    progress: 88,
  },
  {
    firstName: "Liam",
    lastName: "Dupont",
    age: "22",
    status: "closed",
    progress: 638,
  },
  {
    firstName: "Ines",
    lastName: "Larsen",
    age: "23",
    status: "active",
    progress: 851,
  },
  {
    firstName: "Sofia",
    lastName: "Okafor",
    age: "101",
    status: "closed",
    progress: 87,
  },
  {
    firstName: "Noah",
    lastName: "Okafor",
    age: "14",
    status: "pending",
    progress: 916,
  },
  {
    firstName: "Lucas",
    lastName: "Haddad",
    age: "11",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Ruby",
    lastName: "Dupont",
    age: "55",
    status: "pending",
    progress: 672,
  },
  {
    firstName: "Emma",
    lastName: "Rossi",
    age: "11",
    status: "closed",
    progress: 104,
  },
  {
    firstName: "Nora",
    lastName: "Nakamura",
    age: "14",
    status: "pending",
    progress: 20,
  },
  {
    firstName: "Liam",
    lastName: "Bakker",
    age: "33",
    status: "active",
    progress: 574,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "10",
    status: "closed",
    progress: 804,
  },
  {
    firstName: "Milan",
    lastName: "Nakamura",
    age: "33",
    status: "pending",
    progress: 818,
  },
  {
    firstName: "Olivia",
    lastName: "Muller",
    age: "22",
    status: "closed",
    progress: 741,
  },
  {
    firstName: "Milan",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "33",
    status: "closed",
    progress: 916,
  },
  {
    firstName: "Ava",
    lastName: "Rossi",
    age: "10",
    status: "active",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Zara",
    lastName: "Larsen",
    age: "11",
    status: "closed",
    progress: 432,
  },
  {
    firstName: "Zara",
    lastName: "Andersen",
    age: "22",
    status: "active",
    progress: 333,
  },
  {
    firstName: "Lucas",
    lastName: "Costa",
    age: "10",
    status: "pending",
    progress: 88,
  },
  {
    firstName: "Liam",
    lastName: "Dupont",
    age: "22",
    status: "closed",
    progress: 638,
  },
  {
    firstName: "Ines",
    lastName: "Larsen",
    age: "23",
    status: "active",
    progress: 851,
  },
  {
    firstName: "Sofia",
    lastName: "Okafor",
    age: "101",
    status: "closed",
    progress: 87,
  },
  {
    firstName: "Noah",
    lastName: "Okafor",
    age: "14",
    status: "pending",
    progress: 916,
  },
  {
    firstName: "Lucas",
    lastName: "Haddad",
    age: "11",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Ruby",
    lastName: "Dupont",
    age: "55",
    status: "pending",
    progress: 672,
  },
  {
    firstName: "Emma",
    lastName: "Rossi",
    age: "11",
    status: "closed",
    progress: 104,
  },
  {
    firstName: "Nora",
    lastName: "Nakamura",
    age: "14",
    status: "pending",
    progress: 20,
  },
  {
    firstName: "Liam",
    lastName: "Bakker",
    age: "33",
    status: "active",
    progress: 574,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "10",
    status: "closed",
    progress: 804,
  },
  {
    firstName: "Milan",
    lastName: "Nakamura",
    age: "33",
    status: "pending",
    progress: 818,
  },
  {
    firstName: "Olivia",
    lastName: "Muller",
    age: "22",
    status: "closed",
    progress: 741,
  },
  {
    firstName: "Milan",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "33",
    status: "closed",
    progress: 916,
  },
  {
    firstName: "Ava",
    lastName: "Rossi",
    age: "10",
    status: "active",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Zara",
    lastName: "Larsen",
    age: "11",
    status: "closed",
    progress: 432,
  },
  {
    firstName: "Zara",
    lastName: "Andersen",
    age: "22",
    status: "active",
    progress: 333,
  },
  {
    firstName: "Lucas",
    lastName: "Costa",
    age: "10",
    status: "pending",
    progress: 88,
  },
  {
    firstName: "Liam",
    lastName: "Dupont",
    age: "22",
    status: "closed",
    progress: 638,
  },
  {
    firstName: "Ines",
    lastName: "Larsen",
    age: "23",
    status: "active",
    progress: 851,
  },
  {
    firstName: "Sofia",
    lastName: "Okafor",
    age: "101",
    status: "closed",
    progress: 87,
  },
  {
    firstName: "Noah",
    lastName: "Okafor",
    age: "14",
    status: "pending",
    progress: 916,
  },
  {
    firstName: "Lucas",
    lastName: "Haddad",
    age: "11",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Ruby",
    lastName: "Dupont",
    age: "55",
    status: "pending",
    progress: 672,
  },
  {
    firstName: "Emma",
    lastName: "Rossi",
    age: "11",
    status: "closed",
    progress: 104,
  },
  {
    firstName: "Nora",
    lastName: "Nakamura",
    age: "14",
    status: "pending",
    progress: 20,
  },
  {
    firstName: "Liam",
    lastName: "Bakker",
    age: "33",
    status: "active",
    progress: 574,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "10",
    status: "closed",
    progress: 804,
  },
  {
    firstName: "Milan",
    lastName: "Nakamura",
    age: "33",
    status: "pending",
    progress: 818,
  },
  {
    firstName: "Olivia",
    lastName: "Muller",
    age: "22",
    status: "closed",
    progress: 741,
  },
  {
    firstName: "Milan",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "33",
    status: "closed",
    progress: 916,
  },
  {
    firstName: "Ava",
    lastName: "Rossi",
    age: "10",
    status: "active",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Zara",
    lastName: "Larsen",
    age: "11",
    status: "closed",
    progress: 432,
  },
  {
    firstName: "Zara",
    lastName: "Andersen",
    age: "22",
    status: "active",
    progress: 333,
  },
  {
    firstName: "Lucas",
    lastName: "Costa",
    age: "10",
    status: "pending",
    progress: 88,
  },
  {
    firstName: "Liam",
    lastName: "Dupont",
    age: "22",
    status: "closed",
    progress: 638,
  },
  {
    firstName: "Ines",
    lastName: "Larsen",
    age: "23",
    status: "active",
    progress: 851,
  },
  {
    firstName: "Sofia",
    lastName: "Okafor",
    age: "101",
    status: "closed",
    progress: 87,
  },
  {
    firstName: "Noah",
    lastName: "Okafor",
    age: "14",
    status: "pending",
    progress: 916,
  },
  {
    firstName: "Lucas",
    lastName: "Haddad",
    age: "11",
    status: "pending",
    progress: 222,
  },
  {
    firstName: "Ruby",
    lastName: "Dupont",
    age: "55",
    status: "pending",
    progress: 672,
  },
  {
    firstName: "Emma",
    lastName: "Rossi",
    age: "11",
    status: "closed",
    progress: 104,
  },
  {
    firstName: "Nora",
    lastName: "Nakamura",
    age: "14",
    status: "pending",
    progress: 20,
  },
  {
    firstName: "Liam",
    lastName: "Bakker",
    age: "33",
    status: "active",
    progress: 574,
  },
  {
    firstName: "Mia",
    lastName: "Bakker",
    age: "10",
    status: "closed",
    progress: 804,
  },
  {
    firstName: "Milan",
    lastName: "Nakamura",
    age: "33",
    status: "pending",
    progress: 818,
  },
  {
    firstName: "Olivia",
    lastName: "Muller",
    age: "22",
    status: "closed",
    progress: 741,
  },
  {
    firstName: "Milan",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
  {
    firstName: "end",
    lastName: "Novak",
    age: "11",
    status: "pending",
    progress: 456,
  },
];

const selectors = [
  {
    title: "testPlace1",
    queryTitle: "hossein",
    options: [
      {
        title: "test1",
        value: "one",
      },
      {
        title: "test1",
        value: "o21",
      },
      {
        title: "test1",
        value: "21",
      },
      {
        title: "test1",
        value: "on1",
      },
      {
        title: "test2",
        value: "test2",
      },
    ],
  },
  {
    title: "testPlace2",
    queryTitle: "testquery2",
    options: [
      {
        title: "test1",
        value: "test1",
      },
      {
        title: "test2",
        value: "test2",
      },
    ],
  },
];

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  
  const test = function (){
    return (
      <>
        <Button onClick={() => setModalOpen(true)}>hosssein</Button>
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <p>test</p>
        </Modal>
      </>
    );
  };
  return (
    <Suspense>
      <DataTable selectors={selectors} modalContent={test()} data={testData} columns={columns} />
    </Suspense>
  );
}