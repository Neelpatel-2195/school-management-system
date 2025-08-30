import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Gallery from "./Pages/Gallery";
import Blog from "./Pages/Blogs";
import Teacher from "./Pages/Teachers";
import Contact from "./Pages/Contactus";
import MainLayout from "./Pages/MainLayout";
import AdminLayout from "./Admin/AdminLayout";
import AdminDashboard from "./Admin/AdminDashboard";
import AdminGallery from "./Admin/AdminGallery";
import AdminTeacher from "./Admin/AdminTeacher";
import AdminBlogs from "./Admin/AdminBlogs";
import UploadImage from './Admin/UploadImage'
import UploadBlogsData from './Admin/UploadBlogsData'
import UploadTeacherData from './Admin/UploadTeacherData'
import EditTeacherData from './Admin/EditTeacherData'
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
          <Route path="/admin/teacher" element={<AdminTeacher />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
          <Route path="/admin/uploadimage" element={<UploadImage />} />
          <Route path="/admin/uploadteacherdata" element={<UploadTeacherData />} />
          <Route path="/edit-teacher" element={<EditTeacherData />} />
          <Route path="/admin/uploadblogsdata" element={<UploadBlogsData />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
