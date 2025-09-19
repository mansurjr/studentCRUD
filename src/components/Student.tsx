import { memo, useEffect, useState, useCallback } from "react";
import StudentForm from "./StudentForm";
import StudentView from "./StudentView";
import Header from "./Header";
import type { IStudent } from "../types";
import { api } from "../api/intex";

const Student = () => {
  const [reload, setReload] = useState(false);
  const [data, setData] = useState<IStudent[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<IStudent | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/student");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData, reload]);

  const handleAddStudent = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student: IStudent) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Header onAdd={handleAddStudent} />
      <div className="container mx-auto p-4">
        <StudentView
          data={data}
          loading={loading}
          setReload={() => setReload((p) => !p)}
          onEdit={handleEditStudent}
        />
        <StudentForm
          setReload={() => setReload((p) => !p)}
          open={isModalOpen}
          setOpen={setIsModalOpen}
          initialValues={editingStudent}
        />
      </div>
    </div>
  );
};

export default memo(Student);
