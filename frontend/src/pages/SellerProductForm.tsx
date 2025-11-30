import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { sellerProductsApi, CreateProductRequest, UpdateProductRequest } from '../api/sellerProducts'
import { categoriesApi } from '../api/categories'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  stockQuantity: z.number().min(0, 'Stock quantity must be 0 or greater'),
  sku: z.string().optional(),
  categoryId: z.number().min(1, 'Category is required'),
  images: z.string().optional(),
})

type ProductFormData = z.infer<typeof productSchema>

const SellerProductForm = () => {
  const { id } = useParams<{ id?: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const isEdit = !!id

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  })

  const { data: product } = useQuery({
    queryKey: ['sellerProduct', id],
    queryFn: () => sellerProductsApi.getById(Number(id!)),
    enabled: isEdit && !!id,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      stockQuantity: 0,
      images: '',
    },
  })

  useEffect(() => {
    if (product) {
      setValue('name', product.name)
      setValue('description', product.description || '')
      setValue('price', product.price)
      setValue('stockQuantity', product.stockQuantity)
      setValue('sku', product.sku || '')
      setValue('categoryId', product.categoryId)
      setValue('images', product.images?.[0] || '')
    }
  }, [product, setValue])

  const createMutation = useMutation({
    mutationFn: (data: CreateProductRequest) => sellerProductsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sellerProducts'] })
      toast.success('Product created successfully!')
      navigate('/seller/products')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create product')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: UpdateProductRequest) => sellerProductsApi.update(Number(id!), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sellerProducts'] })
      queryClient.invalidateQueries({ queryKey: ['sellerProduct', id] })
      toast.success('Product updated successfully!')
      navigate('/seller/products')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update product')
    },
  })

  const onSubmit = (data: ProductFormData) => {
    const images = data.images ? data.images.split('\n').filter(img => img.trim()) : []
    
    if (isEdit) {
      updateMutation.mutate({
        name: data.name,
        description: data.description || undefined,
        price: data.price,
        stockQuantity: data.stockQuantity,
        sku: data.sku || undefined,
        categoryId: data.categoryId,
        images: images.length > 0 ? images : undefined,
      })
    } else {
      createMutation.mutate({
        name: data.name,
        description: data.description || undefined,
        price: data.price,
        stockQuantity: data.stockQuantity,
        sku: data.sku || undefined,
        categoryId: data.categoryId,
        images: images.length > 0 ? images : undefined,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          {isEdit ? 'Edit Product' : 'Create New Product'}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-8 shadow-lg space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              id="name"
              {...register('name')}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              {...register('description')}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Price *
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.price ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>}
            </div>

            <div>
              <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-700 mb-2">
                Stock Quantity *
              </label>
              <input
                id="stockQuantity"
                type="number"
                {...register('stockQuantity', { valueAsNumber: true })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.stockQuantity ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.stockQuantity && (
                <p className="mt-1 text-sm text-red-600">{errors.stockQuantity.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="sku" className="block text-sm font-medium text-gray-700 mb-2">
                SKU
              </label>
              <input
                id="sku"
                {...register('sku')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="categoryId"
                {...register('categoryId', { valueAsNumber: true })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.categoryId ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select a category</option>
                {categories?.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="mt-1 text-sm text-red-600">{errors.categoryId.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-2">
              Image URLs (one per line)
            </label>
            <textarea
              id="images"
              {...register('images')}
              rows={3}
              placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="mt-1 text-sm text-gray-500">Enter image URLs, one per line</p>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={createMutation.isPending || updateMutation.isPending}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createMutation.isPending || updateMutation.isPending
                ? 'Saving...'
                : isEdit
                ? 'Update Product'
                : 'Create Product'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/seller/products')}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SellerProductForm

