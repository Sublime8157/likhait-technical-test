class Api::CategoriesController < ApplicationController
  def index
    categories = Category.order(created_at: :desc)
    render json: categories
  end

  def create
    category = Category.new(category_params)

    if category.save
      render json: category, status: :created
    else
      render json: { error: category.errors.full_messages.join(", ") }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotUnique
    render json: { error: "Category name already exists" }, status: :unprocessable_entity
  end

  def update
    category = Category.find(params[:id])

    if category.update(category_params)
      render json: category, status: :ok
    else
      render json: { error: category.errors.full_messages.join(", ") }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotUnique
    render json: { error: "Category name already exists" }, status: :unprocessable_entity
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Category not found" }, status: :not_found
  end

  # this servers as list of the categories will be used by input select filtered only active
  def category_lookup
    lookup = Category.where(active: true)
    render json: lookup
  end

  def destroy
    category = Category.find(params[:id])

    if category.destroy
      head :no_content
    else
      render json: { error: category.errors.full_messages.join(", ") }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Category not found" }, status: :not_found
  end

  private

  def category_params
    params.require(:category).permit(:name, :description, :active)
  end
end
