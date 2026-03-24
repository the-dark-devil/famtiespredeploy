'use client';

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PAGE_CSS = "body {\r\n  margin: 0;\r\n  font-family: 'Poppins', sans-serif;\r\n  background: #f7f9fb;\r\n  color: #333;\r\n}\r\n\r\n.title {\r\n  text-align: center;\r\n  padding: 20px;\r\n  color: #2c3e50;\r\n}\r\n\r\n.tree-container {\r\n  overflow-x: auto;\r\n  padding: 20px;\r\n}\r\n\r\n.family-tree {\r\n  display: flex;\r\n  justify-content: center;\r\n}\r\n\r\n/* Tree structure */\r\n.family-tree ul {\r\n  padding-top: 20px;\r\n  position: relative;\r\n  display: flex;\r\n  justify-content: center;\r\n  list-style-type: none;\r\n}\r\n\r\n.family-tree li {\r\n  text-align: center;\r\n  position: relative;\r\n  padding: 20px 5px 0 5px;\r\n}\r\n\r\n/* Connecting lines */\r\n.family-tree li::before, \r\n.family-tree li::after {\r\n  content: '';\r\n  position: absolute;\r\n  top: 0;\r\n  right: 50%;\r\n  border-top: 1px solid #ccc;\r\n  width: 50%;\r\n  height: 20px;\r\n}\r\n\r\n.family-tree li::after {\r\n  right: auto;\r\n  left: 50%;\r\n  border-left: 1px solid #ccc;\r\n}\r\n\r\n.family-tree li:only-child::before,\r\n.family-tree li:only-child::after {\r\n  display: none;\r\n}\r\n\r\n.family-tree li:only-child {\r\n  padding-top: 0;\r\n}\r\n\r\n.family-tree ul ul::before {\r\n  content: '';\r\n  position: absolute;\r\n  top: 0;\r\n  left: 50%;\r\n  border-left: 1px solid #ccc;\r\n  width: 0;\r\n  height: 20px;\r\n}\r\n\r\n/* Person nodes */\r\n.person {\r\n  display: inline-block;\r\n  border: 2px solid #4CAF50;\r\n  background: #ffffff;\r\n  border-radius: 50px;\r\n  padding: 10px 20px;\r\n  font-size: 14px;\r\n  position: relative;\r\n  cursor: pointer;\r\n  transition: all 0.3s ease;\r\n  white-space: nowrap;\r\n}\r\n\r\n.person:hover {\r\n  background: #4CAF50;\r\n  color: white;\r\n}\r\n\r\n/* Tooltip */\r\n.person::after {\r\n  content: attr(data-info);\r\n  position: absolute;\r\n  bottom: 120%;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  background: rgba(51, 51, 51, 0.9);\r\n  color: #fff;\r\n  padding: 5px 10px;\r\n  border-radius: 5px;\r\n  white-space: nowrap;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transition: opacity 0.3s;\r\n  font-size: 12px;\r\n}\r\n\r\n.person:hover::after {\r\n  opacity: 1;\r\n}\r\n\r\n/* Responsive adjustments */\r\n@media (max-width: 600px) {\r\n  .person {\r\n    padding: 6px 12px;\r\n    font-size: 12px;\r\n  }\r\n}\r\n";

type Member = {
  id: number;
  name: string;
  info: string;
  parentId: number | null;
};

const familyData: Member[] = [
  { id: 1, name: "Grandfather", info: "Born: 1940", parentId: null },
  { id: 2, name: "Father", info: "Born: 1965", parentId: 1 },
  { id: 3, name: "Uncle", info: "Born: 1968", parentId: 1 },
  { id: 4, name: "You", info: "Born: 1995", parentId: 2 },
  { id: 5, name: "Sibling", info: "Born: 1998", parentId: 2 },
  { id: 6, name: "Cousin", info: "Born: 2000", parentId: 3 },
  { id: 7, name: "Nephew", info: "Born: 2025", parentId: 4 }
];

function TreeBranch({ parentId }: { parentId: number | null }) {
  const members = familyData.filter((member) => member.parentId === parentId);
  if (!members.length) return null;

  return (
    <ul>
      {members.map((member) => (
        <li key={member.id}>
          <div className="person" data-info={member.info}>
            {member.name}
          </div>
          <TreeBranch parentId={member.id} />
        </li>
      ))}
    </ul>
  );
}

export default function ViewTreePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Navbar />
      <h1 className="title">FamTies Family Tree</h1>
      <div className="tree-container">
        <div className="family-tree">
          <TreeBranch parentId={null} />
        </div>
      </div>
      <Footer />
    </>
  );
}
