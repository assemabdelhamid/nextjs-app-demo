export default function Loading(){

    return(
        <div>
            
            <div class=" w-full max-w-sm rounded-md border border-amber-200 p-4 ml-5 ">
            <div class="flex animate-pulse space-x-4">
                <div class="size-10 rounded-full bg-amber-200"></div>
                <div class="flex-1 space-y-6 py-1">
                <div class="h-2 rounded bg-amber-200"></div>
                <div class="space-y-3">
                    <div class="grid grid-cols-3 gap-4">
                    <div class="col-span-2 h-2 rounded bg-amber-200"></div>
                    <div class="col-span-1 h-2 rounded bg-amber-200"></div>
                    </div>
                    <div class="h-2 rounded bg-amber-200"></div>
                </div>
                </div>
            </div>
            </div>
             
        </div>
    )
}