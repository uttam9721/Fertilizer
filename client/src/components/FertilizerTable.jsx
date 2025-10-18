import React from "react";
import { useTable, useSortBy, useFilters } from "react-table";

const FertilizerTable = ({ data }) => {
  const columns = React.useMemo(
    () => [
      { Header: "Name", accessor: "name" },
      { Header: "State", accessor: "state" },
      { Header: "Requirement", accessor: "requirement" },
      { Header: "Available", accessor: "available" },
    ],
    []
  );

  const tableInstance = useTable({ columns, data }, useFilters, useSortBy);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = tableInstance;

  return (
    <div className="overflow-x-auto bg-white p-4 rounded-2xl shadow-md">
      <table {...getTableProps()} className="min-w-full text-left">
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} className="bg-gray-200">
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="p-2 cursor-pointer"
                >
                  {column.render("Header")}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map((row) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} className="border-b hover:bg-gray-100">
                {row.cells.map((cell) => (
                  <td {...cell.getCellProps()} className="p-2">
                    {cell.render("Cell")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FertilizerTable;
