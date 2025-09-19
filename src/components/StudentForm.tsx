import React, { useEffect } from "react";
import { Button, DatePicker, Form, Input, Select, Modal, message } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import { api } from "../api/intex";
import type { IStudent } from "../types";

const { Option } = Select;

type FieldType = {
  fname: string;
  lname: string;
  birthdate: dayjs.Dayjs;
  phone: string;
  gender: "male" | "female" | "other";
};

interface IProps {
  setReload: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  initialValues?: IStudent | null;
}

const StudentForm: React.FC<IProps> = ({
  setReload,
  open,
  setOpen,
  initialValues,
}) => {
  const [form] = useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        birthdate: dayjs.unix(initialValues.birthdate),
      });
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  const onFinish = async (values: FieldType) => {
    try {
      const studentData = {
        ...values,
        birthdate: values.birthdate.unix(),
      };

      if (initialValues && initialValues.id) {
        await api.put(`/student/${initialValues.id}`, studentData);
        message.success("Student updated successfully!");
      } else {
        await api.post("/student", studentData);
        message.success("Student added successfully!");
      }
      setOpen(false);
      form.resetFields();
      setReload();
    } catch (error) {
      console.error("Submission error:", error);
      message.error("Submission failed.");
    }
  };

  const handleCancel = () => {
    setOpen(false);
    form.resetFields();
  };

  return (
    <Modal
      title={initialValues ? "Edit Student" : "Add New Student"}
      open={open}
      onCancel={handleCancel}
      footer={null}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          gender: "male",
        }}>
        <Form.Item<FieldType>
          name="fname"
          label="First Name"
          rules={[
            { required: true, message: "Please input your first name!" },
          ]}>
          <Input placeholder="John" />
        </Form.Item>
        <Form.Item<FieldType>
          name="lname"
          label="Last Name"
          rules={[{ required: true, message: "Please input your last name!" }]}>
          <Input placeholder="Doe" />
        </Form.Item>
        <Form.Item<FieldType>
          name="birthdate"
          label="Birth Date"
          rules={[
            { required: true, message: "Please select your birth date!" },
          ]}>
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item<FieldType>
          name="phone"
          label="Phone Number"
          rules={[
            { required: true, message: "Please input your phone number!" },
            {
              pattern: /^\d{9}$/,
              message: "Phone number must be exactly 9 digits!",
            },
          ]}>
          <Input placeholder="991234567" addonBefore="+998" />
        </Form.Item>
        <Form.Item<FieldType>
          name="gender"
          label="Gender"
          rules={[{ required: true, message: "Please select your gender!" }]}>
          <Select>
            <Option value="male">Male</Option>
            <Option value="female">Female</Option>
            <Option value="other">Other</Option>
          </Select>
        </Form.Item>
        <Form.Item className="mt-6">
          <Button type="primary" htmlType="submit" className="w-full">
            {initialValues ? "Update" : "Add"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default StudentForm;
