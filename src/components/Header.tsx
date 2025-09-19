import { memo } from "react";
import { Button } from "antd";

interface IProps {
  onAdd: () => void;
}

const Header = ({ onAdd }: IProps) => {
  return (
    <div className="p-4 bg-gray-100 shadow-sm sticky top-0 z-10">
      <div className="flex justify-between items-center container mx-auto">
        <div className="text-xl font-bold">Student CRUD</div>
        <Button type="primary" onClick={onAdd}>
          Add Student
        </Button>
      </div>
    </div>
  );
};

export default memo(Header);
