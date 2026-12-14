-- Run in a new practice database only.
CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,team TEXT,salary INTEGER);
INSERT INTO employees VALUES (1,'Asha','IT',7000),(2,'Ben','HR',4500),(3,'Chen','IT',8000),(4,'Dia','Sales',4000);
CREATE TABLE departments(team TEXT PRIMARY KEY,manager TEXT);
INSERT INTO departments VALUES ('IT','Mira'),('HR','Omar'),('Sales','Lee');
