
const Notification=()=>{
    return(
        <div>
        <div className="p-4">
            <h2>Notification</h2>
            <p>Manage your notifications here.</p>
        </div>
        <div className="flex justify-start gap-4 p-4">
            <button className="bg-blue-500 text-white p-2 rounded">{"All (5)"}</button>
            <button className="bg-gray-300 text-gray-700 p-2 rounded">{"Unread (2)"}</button>
        </div>
        <div className="p-4">
            <ul className="space-y-4">
                <li className="bg-white p-4 rounded shadow">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-semibold">New comment on your task</p>
                            <p className="text-gray-500 text-sm">You have a new comment on your task "Design Homepage".</p>
                        </div>
                        <span className="text-gray-400 text-sm">2 hours ago</span>
                    </div>
                </li>
                <li className="bg-white p-4 rounded shadow">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-semibold">Task completed</p>
                            <p className="text-gray-500 text-sm">Your task "Implement Login" has been marked as completed.</p>
                        </div>
                        <span className="text-gray-400 text-sm">1 day ago</span>
                    </div>
                </li>
                <li className="bg-white p-4 rounded shadow">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-semibold">New project assigned</p>
                            <p className="text-gray-500 text-sm">You have been assigned to the project "Marketing Campaign".</p>
                        </div>
                        <span className="text-gray-400 text-sm">3 days ago</span>
                    </div>
                </li>
            </ul>   
        </div>
        </div>
    )
}

export default Notification;