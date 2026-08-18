import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    Department: 'Department',
    Category: 'Category',
    Asset: 'Asset',
    Allocation: 'Allocation',
    Resource: 'Resource',
    Booking: 'Booking',
    Maintanance: 'Maintanance',
    Audit: 'Audit'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    username: 'username',
    email: 'email',
    password: 'password',
    roles: 'roles',
    deptId: 'deptId'
};
export const DepartmentScalarFieldEnum = {
    id: 'id',
    department_name: 'department_name',
    headId: 'headId',
    parent_deptId: 'parent_deptId',
    status: 'status'
};
export const CategoryScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
export const AssetScalarFieldEnum = {
    id: 'id',
    name: 'name',
    categoryId: 'categoryId',
    missing: 'missing'
};
export const AllocationScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    userId: 'userId',
    reason: 'reason',
    allocated_date: 'allocated_date',
    return_date: 'return_date',
    status: 'status',
    location: 'location'
};
export const ResourceScalarFieldEnum = {
    id: 'id',
    name: 'name'
};
export const BookingScalarFieldEnum = {
    id: 'id',
    resourceId: 'resourceId',
    start_time: 'start_time',
    end_time: 'end_time'
};
export const MaintananceScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    technician_name: 'technician_name',
    status: 'status'
};
export const AuditScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    expected_location: 'expected_location',
    status: 'status'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map