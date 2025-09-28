import React from "react";
import { Card, CardContent, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Student } from "../students/types";

interface Props {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

const StudentItem: React.FC<Props> = ({ student, onEdit, onDelete }) => {
  return (
    <Card
      sx={{
        minWidth: 250,
        maxWidth: 300,
        boxShadow: 3,
        borderRadius: 2,
        margin: "auto",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {student.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Age: {student.age} • Grade: {student.grade}
        </Typography>
        <div style={{ marginTop: "10px" }}>
          <IconButton size="small" onClick={() => onEdit(student)}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(student.id)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentItem;
