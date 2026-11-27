-- commit,rollback and savepoint
BEGIN;
  INSERT INTO projects(client_id, title, budget) VALUES (2, 'Txn demo project', 1000);
  SAVEPOINT after_project;
  INSERT INTO projects(client_id, title, budget) VALUES (2, 'Bad project', -5);   
  ROLLBACK TO SAVEPOINT after_project;                                           
  SELECT title FROM projects WHERE title LIKE '%demo%' OR title = 'Bad project'; 
ROLLBACK;                                                                        
SELECT COUNT(*) AS should_be_zero FROM projects WHERE title = 'Txn demo project';


-- Read the row and remember its version, then update ONLY if nobody changed it meanwhile.
SELECT project_id, budget, version FROM projects WHERE project_id = 1;
UPDATE projects SET budget = 55000 WHERE project_id = 1 AND version = 1 RETURNING project_id, version;  
UPDATE projects SET budget = 60000 WHERE project_id = 1 AND version = 1 RETURNING project_id, version;   

SELECT pay_invoice(1, 2, 'UPI');
