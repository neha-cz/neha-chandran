import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import { sections } from "@/components/Nav";
import Site from "./pages/Site";

const App = () => (
  <BrowserRouter>
    <Layout>
      <Routes>
        {sections.map(({ id, path }) => (
          <Route key={id} path={path} element={<Site initial={id} />} />
        ))}
        <Route path="*" element={<Site />} />
      </Routes>
    </Layout>
  </BrowserRouter>
);

export default App;
