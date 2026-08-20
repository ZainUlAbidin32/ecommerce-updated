export default function AdminDashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse">
      {/* Header */}
      <div className="mb-10">
        <div className="h-10 w-56 rounded-lg bg-gray-200"></div>

        <div className="mt-3 h-5 w-80 rounded-lg bg-gray-200"></div>
      </div>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="rounded-3xl bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              
              <div>
                <div className="h-4 w-20 rounded bg-gray-200"></div>

                <div className="mt-3 h-10 w-16 rounded bg-gray-200"></div>
              </div>


              <div className="h-14 w-14 rounded-2xl bg-gray-200"></div>

            </div>
          </div>
        ))}
      </div>


      {/* Order Status */}
      <div className="mt-12 rounded-3xl bg-white p-8 shadow-lg">
        <div className="h-7 w-56 rounded bg-gray-200"></div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1,2,3,4].map((item)=>(
            <div
              key={item}
              className="h-24 rounded-2xl bg-gray-200"
            />
          ))}
        </div>
      </div>


      {/* Quick Actions */}
      <div className="mt-12 rounded-3xl bg-white p-8 shadow-lg">
        <div className="h-7 w-48 rounded bg-gray-200"></div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[1,2,3,4].map((item)=>(
            <div
              key={item}
              className="h-16 rounded-2xl bg-gray-200"
            />
          ))}
        </div>
      </div>


      {/* Lists */}
      {[1,2,3].map((section)=>(
        <div
          key={section}
          className="mt-12 rounded-3xl bg-white p-8 shadow-lg"
        >
          <div className="h-7 w-52 rounded bg-gray-200"></div>

          <div className="mt-6 space-y-4">
            {[1,2,3,4].map((row)=>(
              <div
                key={row}
                className="h-16 rounded-2xl bg-gray-200"
              />
            ))}
          </div>
        </div>
      ))}

    </div>
  );
}