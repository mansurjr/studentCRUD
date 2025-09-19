import { memo, type FC } from "react";
import type { IStudent } from "../types";
import { Card, Button, message, Popconfirm, Skeleton, Image } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { api } from "../api/intex";

interface IProps {
  data: IStudent[];
  loading: boolean;
  setReload: () => void;
  onEdit: (student: IStudent) => void;
}

const StudentView: FC<IProps> = ({ data, setReload, onEdit, loading }) => {
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/student/${id}`);
      message.success("Student deleted successfully!");
      setReload();
    } catch (error) {
      console.error("Deletion error:", error);
      message.error("Deletion failed.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-wrap gap-4 mt-8 justify-center">
        <Skeleton active paragraph={{ rows: 3 }} />
        <Skeleton active paragraph={{ rows: 3 }} />
        <Skeleton active paragraph={{ rows: 3 }} />
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex flex-wrap gap-4 mt-8 justify-center">
        {data.length > 0 ? (
          data.map((student) => (
            <Card
              key={student.id}
              title={`${student.fname} ${student.lname}`}
              className="w-full sm:w-80 shadow-md"
              cover={
                <Image
                  alt={`${student.fname} ${student.lname}`}
                  src={student.image}
                />
              }
              actions={[
                <Button
                  key="edit"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => onEdit(student)}>
                  Edit
                </Button>,
                <Popconfirm
                  key="delete"
                  title="Are you sure you want to delete this student?"
                  onConfirm={() => handleDelete(student.id)}>
                  <Button type="text" icon={<DeleteOutlined />} danger>
                    Delete
                  </Button>
                </Popconfirm>,
              ]}>
              <p>
                Birthdate:{" "}
                {new Date(student.birthdate * 1000).toLocaleDateString()}
              </p>
              <p>Phone: +998{student.phone}</p>
              <p>Gender: {student.gender}</p>
            </Card>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No student data available.
          </p>
        )}
      </div>
    </div>
  );
};

export default memo(StudentView);
