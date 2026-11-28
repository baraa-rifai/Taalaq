import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { VotesContext } from "./VotesContext";
import { useAuth } from "../Hooks/useAuth";

export const VotesProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [votesMap, setVotesMap] = useState(
    () => JSON.parse(localStorage.getItem("tq_votes")) || {}
  );

  useEffect(() => {
    localStorage.setItem("tq_votes", JSON.stringify(votesMap));
  }, [votesMap]);

  const toggleVote = (projectId) => {
    if (!currentUser) return;
    const voterKey = `user_${currentUser.id}`;
    const currentVoters = votesMap[projectId] || [];
    const hasVotedCurrent = currentVoters.includes(voterKey);

    if (hasVotedCurrent) {
      const updatedVoters = currentVoters.filter((v) => v !== voterKey);
      setVotesMap({ ...votesMap, [projectId]: updatedVoters });
      toast.success("Vote removed");
      return;
    }

    const previousVoteEntry = Object.entries(votesMap).find(
      ([id, voters]) =>
        String(id) !== String(projectId) &&
        Array.isArray(voters) &&
        voters.includes(voterKey)
    );

    if (previousVoteEntry) {
      const confirmed = window.confirm(
        "You have already voted for another project. Do you want to change your vote?"
      );
      if (!confirmed) return;

      const [oldProjectId, oldVoters] = previousVoteEntry;
      setVotesMap({
        ...votesMap,
        [oldProjectId]: oldVoters.filter((v) => v !== voterKey),
        [projectId]: [...currentVoters, voterKey],
      });
      toast.success("Vote changed successfully!");
      return;
    }

    setVotesMap({ ...votesMap, [projectId]: [...currentVoters, voterKey] });
    toast.success("Voted successfully!");
  };

  const getProjectVotes = (projectId) => votesMap[projectId] || [];

  const hasUserVoted = (projectId) => {
    if (!currentUser) return false;
    return (votesMap[projectId] || []).includes(`user_${currentUser.id}`);
  };

  return (
    <VotesContext.Provider value={{ votesMap, toggleVote, getProjectVotes, hasUserVoted }}>
      {children}
    </VotesContext.Provider>
  );
};