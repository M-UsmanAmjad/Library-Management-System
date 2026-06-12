import { useEffect, useState } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Legend,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import API from "../services/api";

function Analysis() {

    const [data, setData] = useState([]);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await API.get("/borrow", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            // 🔥 Convert raw data → chart format
            const borrowData = response.data;

            const genreCount = {};

            borrowData.forEach((item) => {
                const genre = item.bookId?.category || "Unknown";

                if (genreCount[genre]) {
                    genreCount[genre]++;
                } else {
                    genreCount[genre] = 1;
                }
            });

            const chartData = Object.keys(genreCount).map((key) => ({
                genre: key,
                count: genreCount[key]
            }));

            setData(chartData);

        } catch (error) {
            console.log(error);
        }
    };

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

    return (
        <div>
            <h1>Borrowing Analytics</h1>

            {data.length > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="count"
                            nameKey="genre"
                            cx="50%"
                            cy="50%"
                            outerRadius={120}
                            label
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            ) : (
                <p>No borrowing data available</p>
            )}
        </div>
    );
}

export default Analysis;