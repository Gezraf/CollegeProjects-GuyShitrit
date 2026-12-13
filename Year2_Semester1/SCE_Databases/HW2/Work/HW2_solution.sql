-- 1. Employees who worked on all projects of client 'X'
SELECT E.eid
FROM Employees E
WHERE NOT EXISTS (
    SELECT *
    FROM Projects P
    WHERE P.client = 'X'
      AND NOT EXISTS (
          SELECT *
          FROM WorkSchedule W
          WHERE W.eid = E.eid
            AND W.pname = P.pname
      )
);

-- 2. Employees that aren't assigned to a project of type 'UI'
SELECT E.eid
FROM Employees E
WHERE NOT EXISTS (
    SELECT *
    FROM WorkSchedule W, Projects P
    WHERE W.pname = P.pname
      AND W.eid = E.eid
      AND P.type = 'UI'
);

-- 3. Employees who worked only on all AI projects
SELECT E.eid
FROM Employees E
WHERE NOT EXISTS (
    SELECT *
    FROM Projects P
    WHERE P.type = 'AI'
    AND NOT EXISTS (
        SELECT *
        FROM WorkSchedule W
        WHERE W.eid = E.eid
        AND W.pname = P.pname
    )
)
AND NOT EXISTS (
    SELECT *
    FROM WorkSchedule W, Projects P
    WHERE W.pname = P.pname
    AND W.eid = E.eid
    AND P.type != 'AI'
);

-- 4. Employees with the highest number of distinct projects
SELECT eid
FROM WorkSchedule
GROUP BY eid
HAVING COUNT(DISTINCT pname) >= ALL (
    SELECT COUNT(DISTINCT pname)
    FROM WorkSchedule
    GROUP BY eid
);

-- 5. Projects with more distinct employees than the average of distinct employees on all projects
SELECT W.pname
FROM WorkSchedule W
GROUP BY W.pname
HAVING COUNT(DISTINCT W.eid) > (
    SELECT AVG(COUNT(DISTINCT W2.eid))
    FROM WorkSchedule W2
    GROUP BY W2.pname
);
