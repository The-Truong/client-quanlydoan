"use client"
import { CategoryOptions } from "@/app/components/categorylist/CategoryOptions";
import { EditorMCE } from "@/app/components/editor/EditorMCE";
import { UploadFilePond } from "@/app/components/upload/UploadFilePond";
import JustValidate from "just-validate";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiPlus } from "react-icons/fi";
import { toast } from "sonner";

export const EditCategoryPage = (props: {
  id: string
}) => {
  const { id } = props;
  const [category, setCategory] = useState<any>(null);
  const [avatars, setAvatars] = useState<any>([]);
  const [isValid, setIsValid] = useState(false);
  const [categoryList, setCategoryList] = useState<any>([]);
  const editorRef = useRef<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  // lấy danh sách danh mục
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/edit/${id}`,{
      credentials: "include",
    })
    .then(res => res.json())
    .then(data => {
      if(data.code == "success") {
        setCategoryList(data.categoryList);
        setCategory(data.categoryDetail);
      }
    })
  },[refreshKey])

  useEffect(() => {
    if(category) {
      // hiển thị ảnh mặc định
      setAvatars(category.avatar ? [{ source: category.avatar }] : []);
      // validate dữ liệu
      const validator = new JustValidate('#categoryEditForm');

      validator
        .addField('#name', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập tên danh mục!',
          },
        ])
        .onFail(() => {
          setIsValid(false);
        })
        .onSuccess(() => {
          setIsValid(true);
        })
    }
  },[category])

  const handleSubmit = (event: any) => {
    event.preventDefault(); // ngăn chặn hành vi load lại trang
    if(isValid) {
      const name = event.target.name.value;
      const parent = event.target.parent.value;
      const position = event.target.position.value;
      const status = event.target.status.value;
      const avatar = avatars.length > 0 ? avatars[0].file : null;
      const description = editorRef.current ? editorRef.current.getContent() : '';
      const formData = new FormData();
      formData.append("name" ,name);
      formData.append("parent" ,parent);
      formData.append("position" ,position);
      formData.append("status" ,status);
      formData.append("avatar" ,avatar);
      formData.append("description" ,description);
      
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/edit/${id}`, {
        method: "PATCH",
        body: formData,
        credentials: "include"
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          toast.success(data.message);
          setRefreshKey((prev) => prev + 1);
        }
      })
    }
  }
  return (
    <>
      { category && (
        <div className="w-full min-w-0 space-y-5">
          {/* Tiêu đề */}
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
              Sửa danh mục
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Cập nhật thông tin danh mục cho hệ thống quản trị Foodie Shop.
            </p>
          </div>

          {/* Form tạo danh mục */}
          <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
            <form className="space-y-5" id="categoryEditForm" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Hàng 1: Tên danh mục + Danh mục cha */}
                <div className="min-w-0">
                  <label
                    htmlFor="category-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Tên danh mục
                  </label>
                  <input
                    defaultValue={category.name}
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Nhập tên danh mục..."
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="category-parent"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Danh mục cha
                  </label>
                  <select
                    id="parent"
                    name="parent"
                    defaultValue={category.parent}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                  >
                    <option value="">-- Chọn danh mục --</option>
                    <CategoryOptions list={categoryList} />
                  </select>
                </div>

                {/* Hàng 2: Vị trí + Trạng thái */}
                <div className="min-w-0">
                  <label
                    htmlFor="category-position"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Vị trí
                  </label>
                  <input
                    defaultValue={category.position}
                    id="position"
                    name="position"
                    type="number"
                    min={1}
                    placeholder="Tự động hoặc nhập số (vd: 1)"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="category-status"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Trạng thái
                  </label>
                  <select
                    id="status"
                    name="status"
                    defaultValue={category.status}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                  >
                    <option value="active">Hoạt động</option>
                    <option value="inactive">Tạm dừng</option>
                  </select>
                </div>

                {/* Hàng 3: Ảnh đại diện chiếm 2 cột */}
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="category-avatar"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Ảnh đại diện
                  </label>
                  <UploadFilePond 
                      files={avatars} 
                      setFiles={setAvatars} 
                      name="avatar" 
                    />
                </div>

                {/* Hàng 4: Mô tả chiếm 2 cột */}
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Mô tả
                  </label>
                  <EditorMCE
                    editorRef={editorRef}
                    id="description"
                    value={category.description}
                  />
                </div>
              </div>

              {/* Cụm nút Tạo mới + Quay lại danh sách căn giữa */}
              <div className="flex flex-col items-center gap-3 pt-2">
                <button
                  className="inline-flex h-10 min-w-[180px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
                >
                  <FiPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Cập nhật</span>
                </button>

                <Link
                  href="/admin/category/list"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D317A] transition-colors hover:text-[#EA580C] hover:underline"
                >
                  <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Quay lại danh sách</span>
                </Link>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
    
  );
}