import { useEffect, useState } from "react";
import axios from "axios";
import { FiTrash2, FiCheck, FiMail } from "react-icons/fi";

function MessageManagement() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_BACKEND_URL;
  const getAuthHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("userToken")}`,
  });

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API_URL}/api/contact`, {
        headers: getAuthHeader(),
      });
      setMessages(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleToggleRead = async (id) => {
    try {
      const { data } = await axios.patch(
        `${API_URL}/api/contact/${id}/read`,
        {},
        { headers: getAuthHeader() },
      );
      setMessages((prev) => prev.map((msg) => (msg._id === id ? data : msg)));
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await axios.delete(`${API_URL}/api/contact/${id}`, {
        headers: getAuthHeader(),
      });
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
    } catch (err) {
      console.error("Failed to delete message:", err);
    }
  };

  if (loading) return <p className="p-6">Loading messages...</p>;
  if (error) return <p className="p-6 text-red-600">Error: {error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Customer Messages ({messages.length})
        </h2>
      </div>

      {messages.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
          No customer messages yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-xl border p-5 shadow-sm transition-colors ${
                msg.isRead
                  ? "bg-slate-50 border-slate-200"
                  : "bg-white border-slate-300"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">
                      {msg.subject}
                    </h3>
                    {!msg.isRead && (
                      <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">
                    From: <span className="font-medium">{msg.name}</span> (
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {msg.email}
                    </a>
                    )
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>
                    {new Date(msg.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <button
                    onClick={() => handleToggleRead(msg._id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-slate-700 hover:bg-slate-100"
                  >
                    {msg.isRead ? (
                      <>
                        <FiMail className="w-3.5 h-3.5" /> Mark Unread
                      </>
                    ) : (
                      <>
                        <FiCheck className="w-3.5 h-3.5" /> Mark Read
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-500 px-2.5 py-1 text-white hover:bg-red-600"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 whitespace-pre-line border-t border-slate-100 pt-3">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MessageManagement;
