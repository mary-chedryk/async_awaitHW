document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "http://localhost:3000/students";
  
    const studentsTableBody = document.querySelector("#students-table tbody");
    const getStudentsBtn = document.getElementById("get-students-btn");
    const addStudentForm = document.getElementById("add-student-form");
  
    // Модалка
    const modal = document.getElementById("modal");
    const closeModalBtn = document.getElementById("close-modal");
    const updateForm = document.getElementById("update-student-form");
    const updateIdInput = document.getElementById("update-id");
    const updateCourseInput = document.getElementById("update-course");
  
    // ===== GET STUDENTS =====
    async function getStudents() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Помилка отримання студентів");
        const students = await response.json();
        renderStudents(students);
      } catch (error) {
        console.error("❌ getStudents:", error.message);
      }
    }
  
    // ===== RENDER STUDENTS =====
    function renderStudents(students) {
      studentsTableBody.innerHTML = "";
  
      students.forEach((student) => {
        const row = document.createElement("tr");
  
        row.innerHTML = `
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.course}</td>
          <td>${student.skills.join(", ")}</td>
          <td>${student.email}</td>
          <td>${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
          <td>
            <button data-id="${student.id}" class="update-btn">Оновити</button>
            <button data-id="${student.id}" class="delete-btn">Видалити</button>
          </td>
        `;
  
        studentsTableBody.appendChild(row);
      });
  
      // Додаємо слухачів на кнопки
      document.querySelectorAll(".update-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          openModal(id);
        });
      });
  
      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          deleteStudent(id);
        });
      });
    }
  
    // ===== ADD STUDENT =====
    async function addStudent(e) {
      e.preventDefault();
  
      const newStudent = {
        name: document.getElementById("name").value,
        age: parseInt(document.getElementById("age").value),
        course: document.getElementById("course").value,
        skills: document.getElementById("skills").value.split(",").map(s => s.trim()),
        email: document.getElementById("email").value,
        isEnrolled: document.getElementById("isEnrolled").checked,
      };
  
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newStudent),
        });
  
        if (!response.ok) throw new Error("Не вдалося додати студента");
  
        addStudentForm.reset();
        getStudents();
      } catch (error) {
        console.error("❌ addStudent:", error.message);
      }
    }
  
    // ===== UPDATE STUDENT =====
    async function updateStudent(id, newCourse) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ course: newCourse }),
        });
  
        if (!response.ok) throw new Error("Не вдалося оновити дані студента");
  
        getStudents();
        closeModal();
      } catch (error) {
        console.error("❌ updateStudent:", error.message);
      }
    }
  
    // ===== DELETE STUDENT =====
    async function deleteStudent(id) {
      if (!confirm("Ви впевнені, що хочете видалити цього студента?")) return;
  
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });
  
        if (!response.ok) throw new Error("Не вдалося видалити студента");
  
        getStudents();
      } catch (error) {
        console.error("❌ deleteStudent:", error.message);
      }
    }
  
    // ===== Modal Functions =====
    function openModal(id) {
      updateIdInput.value = id;
      modal.style.display = "block";
    }
  
    function closeModal() {
      modal.style.display = "none";
    }
  
    closeModalBtn.addEventListener("click", closeModal);
    window.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  
    updateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = updateIdInput.value;
      const newCourse = updateCourseInput.value;
      updateStudent(id, newCourse);
    });
  
    // ===== Event Listeners =====
    getStudentsBtn.addEventListener("click", getStudents);
    addStudentForm.addEventListener("submit", addStudent);
  });
  