/** @jsxImportSource @emotion/react */
// import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styled from "styled-components";
import { css } from "@emotion/react";
import styledEmotion from "@emotion/styled";
import { ChakraProvider, Button as ChakraButton, defaultSystem } from "@chakra-ui/react";
import { Button as AntButton } from "antd";
import MuiButton from "@mui/material/Button";

// React Query client
const queryClient = new QueryClient();

// Styled-components example
const StyledBtn = styled.button`
  background: teal;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
`;

// Emotion styled example
const EmotionBtn = styledEmotion.button`
  background: purple;
  color: white;
  padding: 8px 16px;
`;

// API call with React Query
function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => axios.get("https://jsonplaceholder.typicode.com/users").then(res => res.data),
  });

  if (isLoading) return toast.loading("Loading...");
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-2">Users (React Query + Axios)</h2>
      <pre className="bg-gray-100 p-2 rounded">{JSON.stringify(data, null, 2)}</pre>
      <button onClick={() => toast.dismiss()}>Dismiss</button>
    </div>
  );
}

// Formik + Yup example
const schema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
});

function MyForm() {
  return (
    <Formik
      initialValues={{ email: "" }}
      validationSchema={schema}
      onSubmit={(values) => {
        if (values.email === "test@test.com") {
          toast.error("Invalid email");
        } else {
          toast.success(`Submitted: ${values.email}`);
        }
        // toast.success(`Submitted: ${values.email}`);
      }}
    >
      {() => (
        <Form className="space-y-2 mt-4">
          <Field
            name="email"
            type="email"
            className="border p-2 w-64"
            placeholder="Enter email"
          />
          <ErrorMessage name="email" component="div" className="text-red-500" />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
}

function Home() {
  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">React Dependencies Demo</h1>

      {/* Tailwind */}
      <h2 className="text-xl text-blue-600">Hello Tailwind!</h2>

      {/* Styled Components */}
      <StyledBtn>Styled Components</StyledBtn>

      {/* Emotion */}
      <EmotionBtn>Emotion Styled</EmotionBtn>
      <button css={css`color: red;`}>Emotion Inline CSS</button>

      {/* Chakra */}
      <ChakraButton colorScheme="teal">Chakra Button</ChakraButton>

      {/* Ant Design */}
      <AntButton type="primary">AntD Button</AntButton>

      {/* MUI */}
      <MuiButton variant="contained">MUI Button</MuiButton>

      {/* Toastify */}
      <button
        onClick={() => toast("Hello from Toastify!")}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Show Toast
      </button>

      {/* Formik + Yup */}
      <MyForm />
    </div>
  );
}

export default function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <nav className="space-x-4 p-4 bg-gray-100">
            <Link to="/">Home</Link>
            <Link to="/users">Users</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
          </Routes>
          <ToastContainer />
        </BrowserRouter>
      </QueryClientProvider>
    </ChakraProvider>
  );
}
