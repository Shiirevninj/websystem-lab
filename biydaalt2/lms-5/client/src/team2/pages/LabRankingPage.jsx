// team2/pages/LabRankingsPage.jsx
// Shows student rankings for a lab
// Route: /courses/:course_id/lessons/:lesson_id/rankings

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCourse } from '../context/CourseContext';
import { lessonAPI } from '../api/lessonAPI';
import { getLabRankings, getUserById, getTeamById } from '../utils/mockData';

const LabRankingsPage = () => {
    const { course_id, lesson_id } = useParams();
    const { currentCourse, fetchCourse } = useCourse();
    const [currentLesson, setCurrentLesson] = useState(null);
    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                await fetchCourse(course_id);
                const lessonResponse = await lessonAPI.getLesson(lesson_id);
                setCurrentLesson(lessonResponse.data);

                const labRankings = getLabRankings(parseInt(lesson_id));
                setRankings(labRankings);
            } catch (error) {
                console.error('Error loading rankings:', error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [course_id, lesson_id]);

    const getMedalIcon = (rank) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return rank;
    };

    const getMedalColor = (rank) => {
        if (rank === 1) return 'from-yellow-500 to-orange-500';
        if (rank === 2) return 'from-slate-400 to-slate-500';
        if (rank === 3) return 'from-orange-600 to-orange-700';
        return 'from-slate-600 to-slate-700';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400"></div>
            </div>
        );
    }

    const averageGrade = rankings.length > 0
        ? (rankings.reduce((sum, r) => sum + r.grade, 0) / rankings.length).toFixed(1)
        : 0;

    const highestGrade = rankings.length > 0 ? rankings[0].grade : 0;
    const lowestGrade = rankings.length > 0 ? rankings[rankings.length - 1].grade : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl top-20 right-20 animate-pulse"></div>
                <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl bottom-20 left-20 animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    {/* Breadcrumb */}
                    <div className="flex items-center text-sm mb-6 space-x-2">
                        <Link to="/team2/teacher" className="text-blue-300 hover:text-blue-200">
                            Хичээлүүд
                        </Link>
                        <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <Link to={`/team2/courses/${course_id}/submissions`} className="text-blue-300 hover:text-blue-200">
                            {currentCourse?.name}
                        </Link>
                        <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-300">Rankings</span>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                        <Link
                            to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`}
                            className="flex items-center px-6 py-3 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-600/50 transition-all font-medium border border-slate-600/50"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Даалгаврууд руу буцах
                        </Link>
                    </div>

                    {/* Header */}
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-4xl">
                                🏆
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold text-white mb-2">
                                    Оюутдын Рэнкинг
                                </h1>
                                <p className="text-slate-300 text-lg">{currentLesson?.name}</p>
                            </div>
                        </div>

                        {/* Statistics */}
                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 text-center">
                                <div className="text-sm text-slate-400 mb-1">Дундаж</div>
                                <div className="text-3xl font-bold text-purple-400">{averageGrade}</div>
                            </div>
                            <div className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 text-center">
                                <div className="text-sm text-slate-400 mb-1">Хамгийн өндөр</div>
                                <div className="text-3xl font-bold text-green-400">{highestGrade}</div>
                            </div>
                            <div className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 text-center">
                                <div className="text-sm text-slate-400 mb-1">Хамгийн бага</div>
                                <div className="text-3xl font-bold text-red-400">{lowestGrade}</div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <Link
                                to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`}
                                className="p-4 bg-blue-900/20 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all text-center cursor-pointer"
                            >
                                <div className="text-sm text-blue-300 mb-1">Нийт даалгавар</div>
                                <div className="text-2xl font-bold text-blue-400">{rankings.length}</div>
                            </Link>
                            <div className="p-4 bg-purple-900/20 rounded-xl border border-purple-500/30 text-center">
                                <div className="text-sm text-purple-300 mb-1">Идэвхтэй оюутан</div>
                                <div className="text-2xl font-bold text-purple-400">
                                    {rankings.filter(r => r.grade > 0).length}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Podium - Top 3 */}
                    {rankings.length >= 3 && (
                        <div className="flex items-end justify-center gap-6 mb-12">
                            {/* 2nd Place */}
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <img
                                        src={getUserById(rankings[1].user_id)?.picture}
                                        alt="2nd"
                                        className="w-24 h-24 rounded-full border-4 border-slate-400"
                                    />
                                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center text-2xl shadow-lg">
                                        🥈
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-slate-400 to-slate-500 rounded-t-2xl px-8 py-6 text-center shadow-xl">
                                    <div className="text-white font-bold text-lg mb-1">
                                        {getUserById(rankings[1].user_id)?.first_name}
                                    </div>
                                    <div className="text-3xl font-bold text-white">{rankings[1].grade}</div>
                                    <div className="text-sm text-slate-200 mt-1">2-р байр</div>
                                </div>
                            </div>

                            {/* 1st Place */}
                            <div className="flex flex-col items-center -mt-8">
                                <div className="relative mb-4">
                                    <img
                                        src={getUserById(rankings[0].user_id)?.picture}
                                        alt="1st"
                                        className="w-32 h-32 rounded-full border-4 border-yellow-400 shadow-xl shadow-yellow-500/50"
                                    />
                                    <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-3xl shadow-lg animate-pulse">
                                        🥇
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-t-2xl px-10 py-8 text-center shadow-2xl shadow-yellow-500/50">
                                    <div className="text-white font-bold text-xl mb-2">
                                        {getUserById(rankings[0].user_id)?.first_name}
                                    </div>
                                    <div className="text-4xl font-bold text-white">{rankings[0].grade}</div>
                                    <div className="text-sm text-yellow-100 mt-2">🏆 1-р байр</div>
                                </div>
                            </div>

                            {/* 3rd Place */}
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <img
                                        src={getUserById(rankings[2].user_id)?.picture}
                                        alt="3rd"
                                        className="w-24 h-24 rounded-full border-4 border-orange-600"
                                    />
                                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-orange-600 to-orange-700 flex items-center justify-center text-2xl shadow-lg">
                                        🥉
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-t-2xl px-8 py-6 text-center shadow-xl">
                                    <div className="text-white font-bold text-lg mb-1">
                                        {getUserById(rankings[2].user_id)?.first_name}
                                    </div>
                                    <div className="text-3xl font-bold text-white">{rankings[2].grade}</div>
                                    <div className="text-sm text-orange-200 mt-1">3-р байр</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Full Rankings List */}
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                        <h2 className="text-2xl font-bold text-white mb-6">Бүх оюутдын жагсаалт</h2>

                        <div className="space-y-3">
                            {rankings.map((ranking, index) => {
                                const rank = index + 1;
                                const user = getUserById(ranking.user_id);
                                const team = ranking.is_team ? getTeamById(ranking.team_id) : null;
                                const isTopThree = rank <= 3;

                                return (
                                    <div
                                        key={`${ranking.user_id}-${ranking.submission_id}`}
                                        className={`flex items-center p-4 rounded-xl transition-all duration-300 ${isTopThree
                                            ? `bg-gradient-to-r ${getMedalColor(rank)} bg-opacity-20 border-2`
                                            : 'bg-slate-700/30 border border-slate-600/30 hover:bg-slate-700/50'
                                            }`}
                                    >
                                        {/* Rank */}
                                        <div className={`w-16 h-16 rounded-xl ${isTopThree
                                            ? `bg-gradient-to-br ${getMedalColor(rank)}`
                                            : 'bg-slate-600'
                                            } flex items-center justify-center font-bold text-white text-2xl mr-4 shadow-lg`}>
                                            {getMedalIcon(rank)}
                                        </div>

                                        {/* User Info */}
                                        <img
                                            src={user?.picture}
                                            alt={user?.first_name}
                                            className="w-14 h-14 rounded-full border-2 border-slate-600 mr-4"
                                        />

                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3">
                                                <h3 className="font-bold text-white text-lg">
                                                    {user?.first_name} {user?.last_name}
                                                </h3>
                                                {ranking.is_team && (
                                                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">
                                                        {team?.name}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-slate-400">{user?.email}</p>
                                        </div>

                                        {/* Grade */}
                                        <div className="text-right">
                                            <div className={`text-3xl font-bold ${isTopThree ? 'text-white' : 'text-blue-400'
                                                }`}>
                                                {ranking.grade}
                                            </div>
                                            <div className="text-sm text-slate-400">/ {currentLesson?.point}</div>
                                        </div>

                                        {/* View Button */}
                                        <Link
                                            to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/${ranking.submission_id}`}
                                            className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                                        >
                                            Харах
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>

                        {rankings.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🏆</div>
                                <h3 className="text-xl font-semibold text-white mb-2">Рэнкинг байхгүй</h3>
                                <p className="text-slate-400">Үнэлэгдсэн даалгавар байхгүй байна.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LabRankingsPage;