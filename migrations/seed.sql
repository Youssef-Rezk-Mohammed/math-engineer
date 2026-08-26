-- Seed: grades, sample courses, honor board
INSERT INTO grades (level, label_ar, label_en) VALUES
  (1, 'أولى ثانوي', 'Grade 1'),
  (2, 'ثانية ثانوي', 'Grade 2'),
  (3, 'ثالثة ثانوي', 'Grade 3');

INSERT INTO courses (teacher_id, grade_id, title_ar, title_en, description_ar, price_egp, old_price_egp, is_free, cover_url) VALUES
  (1, 3, 'الأحياء — ثالثة ثانوي', 'Biology G3', 'شرح كامل لمنهج الأحياء ثالثة ثانوي بالفيديو والأسئلة.', 300, 400, 0, NULL),
  (1, 3, 'الجبر والهندسة الفراغية — ثالثة ثانوي', 'Algebra & Solid Geometry G3', 'أهم المسائل والامتحانات النموذجية في الجبر.', 250, 350, 0, NULL);

INSERT INTO honor_board (student_name, tier, grade_id, score, year) VALUES
  ('أ. محمد أحمد', 'diamond', 3, 99, 2026),
  ('أ. سارة علي', 'gold', 3, 95, 2026),
  ('أ. يوسف خالد', 'silver', 2, 91, 2026);
