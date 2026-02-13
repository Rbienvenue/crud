import Image from "next/image";
import {
   Table,
   TableRow,
   TableHead,
   TableBody,
   TableCell,
   TableHeader,
   TableCaption
 } from "@/components/ui/table";

import Modal from "@/components/modal";
import { PlusIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      <Table className="mx-auto w-[80%] rounded mt-5 shadow">
        <TableCaption>
          <Modal/>
        </TableCaption>
        <TableHeader className="rounded">
          <TableRow className="text-center">
            <TableHead colSpan={4} className="w-full text-center bg-accent rounded">
              <span>You can manage your posts here</span>
            </TableHead>
          </TableRow>
          <TableRow className="cursor-pointer">
            <TableHead >
              id
            </TableHead>
            <TableHead >
              name
            </TableHead>
            <TableHead >
              Edit 
            </TableHead>
            <TableHead >
              Delete
            </TableHead >
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              1
            </TableCell>
            <TableCell>
              Elysaa
            </TableCell>
            <TableCell>
              <button className="rounded bg-green-500 text-white p-1 w-[30%] cursor-pointer hover:bg-green-600">Edit</button>
            </TableCell>
            <TableCell>
              <button className="rounded bg-red-500 text-white p-1 w-[30%] cursor-pointer hover:bg-red-600">Delete</button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
