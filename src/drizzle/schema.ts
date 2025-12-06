import { timestamp, varchar } from "drizzle-orm/pg-core"
import {pgTable, uuid} from "drizzle-orm/pg-core"

export const OrganisationTable = pgTable("organisation", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", {length: 255}).notNull()
})

export const TeacherTable = pgTable("teacher", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: varchar("username", {length: 20}).notNull(),
  password: varchar("password", {length: 20}).notNull(),
  firstname: varchar("firstname", {length: 255}).notNull(),
  lastname: varchar("lastname", {length: 255}).notNull()
})

export const StudentTable = pgTable("student", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: varchar("username", {length: 20}).notNull(),
  password: varchar("password", {length: 20}).notNull(),
  firstname: varchar("firstname", {length: 255}).notNull(),
  lastname: varchar("lastname", {length: 255}).notNull(),
  teacherId: uuid("teacher_id").references(() => TeacherTable.id)
})

export const LessonTable = pgTable("lesson", {
  id: uuid("id").primaryKey().defaultRandom(),
  date: timestamp("timestamp").notNull(),
  teacherId: uuid("teacher_id").references(() => TeacherTable.id),
  studentId: uuid("student_id").references(() => StudentTable.id)
})

