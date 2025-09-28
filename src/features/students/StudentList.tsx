import React from "react";
import Grid from "@mui/material/Grid";
import StudentItem from "./StudentItem";
import type { Student } from "../students/types";

interface Props {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

const StudentList: React.FC<Props> = ({ students, onEdit, onDelete }) => {
  return (
    <Grid container spacing={2}>
      {students.map((student) => (
        <Grid item xs={4} sm={2} key={student.id}> 
          <StudentItem student={student} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  );
};

export default StudentList;
