import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import { sendEmail } from "../services/email.service";
import { Editor } from "@tinymce/tinymce-react";

function EmailSender() {

  const [emailData, setEmailData] = useState({
    to: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const editorRef = useRef(null);

  function handleFieldChange(event, name) {
    setEmailData({ ...emailData, [name]: event.target.value });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!emailData.to || !emailData.subject || !emailData.message) {
      toast.error("All fields are required");
      return;
    }

    if (!isValidEmail(emailData.to)) {
      toast.error("Enter valid email");
      return;
    }

    setSending(true);
    const toastId = toast.loading("Sending email...");

    try {
      await sendEmail(emailData);
      toast.success("Email sent successfully ✅", { id: toastId });

      setEmailData({ to: "", subject: "", message: "" });
      editorRef.current.setContent("");

    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Email not sent ❌", { id: toastId });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={`min-h-screen flex justify-center items-center transition-colors duration-500
      ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>

      <div className={`w-full md:w-1/2 mx-4 p-6 rounded-xl shadow-xl border
        transition-all duration-500 transform hover:scale-[1.01]
        ${darkMode 
          ? "bg-gray-800 text-gray-100 border-gray-700" 
          : "bg-white text-gray-900 border-gray-200"}`}>

        {/* HEADER */}
        <div className="flex justify-between items-center mb-3">
          <div>
            <h1 className="text-3xl font-bold">📧 Email Sender</h1>
            <p className="text-sm text-gray-500">
              Gmail-style email composer
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded-full text-sm border transition-all duration-300 hover:scale-105"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          {/* TO */}
          <div className="mt-3">
            <label className="text-sm font-medium">To</label>
            <input
              type="email"
              value={emailData.to}
              onChange={(e) => handleFieldChange(e, "to")}
              placeholder="example@gmail.com"
              className={`w-full mt-1 p-3 rounded-md outline-none transition-all duration-300
              ${darkMode
                ? "bg-gray-700 border border-gray-600 text-white focus:border-blue-400"
                : "bg-gray-50 border border-gray-300 focus:border-blue-500"}`}
            />
          </div>

          {/* SUBJECT */}
          <div className="mt-3">
            <label className="text-sm font-medium">Subject</label>
            <input
              type="text"
              value={emailData.subject}
              onChange={(e) => handleFieldChange(e, "subject")}
              placeholder="Email subject"
              className={`w-full mt-1 p-3 rounded-md outline-none transition-all duration-300
              ${darkMode
                ? "bg-gray-700 border border-gray-600 text-white focus:border-blue-400"
                : "bg-gray-50 border border-gray-300 focus:border-blue-500"}`}
            />
          </div>

          {/* MESSAGE */}
          <div className="mt-4">
            <label className="text-sm font-medium mb-1 block">
              Message
            </label>

            
   <Editor 

   onEditorChange={(content) => {
    setEmailData({
      ...emailData,
      message: content,
    });
   }}
   
   onInit={(evt, editor) => {
    editorRef.current = editor;
  }}
  apiKey="1axcnf2ckjombfr1iyzfrjfspau931jkfdi6c3qnbwehyb31"

  initialValue="<p>This is the initial content of the editor.</p>"
   init={{
    height: 200,   // 👈 YAHI MAIN FIX HAI
    menubar: false,
        plugins: [
          // Core editing features
          'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
          // Your account includes a free trial of TinyMCE premium features
          // Try the most popular premium features until Dec 30, 2025:
          'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'ai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown','importword', 'exportword', 'exportpdf'
        ],
        toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
        tinycomments_mode: 'embedded',
        tinycomments_author: 'Author name',
        mergetags_list: [
          { value: 'First.Name', title: 'First Name' },
          { value: 'Email', title: 'Email' },
        ],
        ai_request: (request, respondWith) => respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
        uploadcare_public_key: 'f9b6feb0390d9b67b8be',
      }}

   />
          </div>

          {/* BUTTONS */}
          <div className="flex justify-center gap-3 mt-5">

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="bg-green-600 hover:bg-green-800 text-white px-4 py-2 rounded-md transition-all hover:scale-105"
            >
              Preview
            </button>

            <button
              type="submit"
              disabled={sending}
              className={`px-4 py-2 rounded-md text-white transition-all hover:scale-105
              ${sending
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-800 shadow-md"}`}
            >
              {sending ? "Sending..." : "Send Email"}
            </button>

            <button
              type="button"
              onClick={() => {
                setEmailData({ to: "", subject: "", message: "" });
                editorRef.current.setContent("");
              }}
              className="bg-gray-600 hover:bg-gray-800 text-white px-4 py-2 rounded-md transition-all hover:scale-105"
            >
              Clear
            </button>

          </div>
        </form>
      </div>

      {/* PREVIEW MODAL */}
      {previewOpen && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 animate-fadeIn">
          <div className={`w-2/3 max-h-[80vh] overflow-auto p-6 rounded-xl animate-scaleIn
            ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}>

            <h2 className="text-xl font-bold mb-2">
              {emailData.subject || "No Subject"}
            </h2>

            <div
              className="border p-3 rounded"
              dangerouslySetInnerHTML={{ __html: emailData.message }}
            />

            <button
              onClick={() => setPreviewOpen(false)}
              className="mt-4 bg-red-600 hover:bg-red-800 text-white px-4 py-2 rounded"
            >
              Close Preview
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default EmailSender;
