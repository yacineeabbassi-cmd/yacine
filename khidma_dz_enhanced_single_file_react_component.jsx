import React, { useState, useEffect } from "react";

export default function KhidmaDZHome() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [newJob, setNewJob] = useState({ title: "", description: "", location: "", type: "", contact: "" });
  const [applyingJob, setApplyingJob] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [application, setApplication] = useState({ name: "", email: "", message: "", file: null });

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobs") || "[]");
    setJobs(savedJobs);
    setFilteredJobs(savedJobs);
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
    handleFilter();
  }, [jobs, query, location, jobType]);

  const handleFilter = () => {
    let result = jobs.filter(
      (job) =>
        (location === "All" || job.location === location) &&
        (jobType === "All" || job.type === jobType) &&
        job.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredJobs(result);
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.description || !newJob.location || !newJob.type || !newJob.contact) {
      alert("يرجى ملء جميع الحقول.");
      return;
    }
    const job = { ...newJob, id: Date.now() };
    setJobs([...jobs, job]);
    setNewJob({ title: "", description: "", location: "", type: "", contact: "" });
    setShowPostModal(false);
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!application.name || !application.email || !application.message) {
      alert("يرجى ملء جميع الحقول.");
      return;
    }
    alert(`تم إرسال طلبك للوظيفة: ${applyingJob.title}`);
    setShowApplyModal(false);
    setApplication({ name: "", email: "", message: "", file: null });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === "application/pdf" || file.type.startsWith("image/"))) {
      setApplication({ ...application, file });
    } else {
      alert("يرجى اختيار ملف PDF أو صورة فقط.");
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 p-4 text-gray-800">
      <h1 className="text-3xl font-bold text-center mb-6">خدمة DZ - منصة فرص العمل في الجزائر</h1>

      <div className="flex flex-wrap gap-3 justify-center mb-4">
        <input
          type="text"
          placeholder="ابحث عن وظيفة..."
          className="p-2 border rounded w-64"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="p-2 border rounded" value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="All">كل الولايات</option>
          <option value="الجزائر العاصمة">الجزائر العاصمة</option>
          <option value="وهران">وهران</option>
          <option value="سطيف">سطيف</option>
          <option value="قسنطينة">قسنطينة</option>
          <option value="تلمسان">تلمسان</option>
        </select>
        <select className="p-2 border rounded" value={jobType} onChange={(e) => setJobType(e.target.value)}>
          <option value="All">كل الأنواع</option>
          <option value="دوام كامل">دوام كامل</option>
          <option value="دوام جزئي">دوام جزئي</option>
          <option value="عمل حر">عمل حر</option>
        </select>
        <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={() => setShowPostModal(true)}>
          + نشر وظيفة جديدة
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredJobs.map((job) => (
          <div key={job.id} className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-1">{job.title}</h2>
            <p className="text-gray-600 mb-2">{job.description}</p>
            <p className="text-sm text-gray-500">📍 {job.location} | 💼 {job.type}</p>
            <button
              onClick={() => {
                setApplyingJob(job);
                setShowApplyModal(true);
              }}
              className="mt-3 bg-blue-600 text-white px-3 py-1 rounded"
            >
              التقديم الآن
            </button>
            <p className="mt-2 text-sm text-green-600">📞 للتواصل: {job.contact}</p>
          </div>
        ))}
      </div>

      {/* Modal نشر وظيفة */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">نشر وظيفة جديدة</h2>
            <form onSubmit={handlePostJob} className="space-y-3">
              <input type="text" placeholder="العنوان" className="border p-2 w-full" value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} />
              <textarea placeholder="الوصف" className="border p-2 w-full" value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}></textarea>
              <input type="text" placeholder="الولاية" className="border p-2 w-full" value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} />
              <input type="text" placeholder="النوع (دوام كامل/جزئي/حر)" className="border p-2 w-full" value={newJob.type} onChange={(e) => setNewJob({ ...newJob, type: e.target.value })} />
              <input type="text" placeholder="معلومات الاتصال (هاتف أو بريد إلكتروني)" className="border p-2 w-full" value={newJob.contact} onChange={(e) => setNewJob({ ...newJob, contact: e.target.value })} />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowPostModal(false)} className="px-4 py-2 bg-gray-400 text-white rounded">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">نشر</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal التقديم */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">التقديم على الوظيفة</h2>
            <form onSubmit={handleApply} className="space-y-3">
              <input type="text" placeholder="الاسم الكامل" className="border p-2 w-full" value={application.name} onChange={(e) => setApplication({ ...application, name: e.target.value })} />
              <input type="email" placeholder="البريد الإلكتروني" className="border p-2 w-full" value={application.email} onChange={(e) => setApplication({ ...application, email: e.target.value })} />
              <textarea placeholder="رسالتك أو خبراتك" className="border p-2 w-full" value={application.message} onChange={(e) => setApplication({ ...application, message: e.target.value })}></textarea>
              <input type="file" accept="application/pdf,image/*" className="border p-2 w-full" onChange={handleFileChange} />
              {application.file && <p className="text-sm text-green-600">📎 تم اختيار: {application.file.name}</p>}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowApplyModal(false)} className="px-4 py-2 bg-gray-400 text-white rounded">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">إرسال الطلب</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
