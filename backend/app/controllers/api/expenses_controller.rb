class Api::ExpensesController < ApplicationController
  before_action :set_expense, only: [:update, :destroy]
  
  def index
    expenses = Expense.includes(:category).order(created_at: :desc)

    expenses = filter_expense_by_date(expenses)

    render json: expenses.map { |expense| format_expense(expense) }
  rescue ArgumentError 
    render json: { error: ["Invalid year or month"] }, status: :unprocessable_entity
  end

  def create
    expense = Expense.new(expense_params)

    if expense.save
      render json: format_expense(expense), status: :created
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update

    if @expense.update(expense_params)
      render json: format_expense(expense), status: :ok
    else
      render json: { errors: @expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    if @expense.destroy
      head :no_content
    else
      render json: { error: @expense.error.full_message }, status: :unprocessable_entity
    end
  end

  private

  def set_expense 
    @expense = Expense.find(params[:id])

  rescue ActiveRecord::RecordNotFound
    render json: { error: ["Expense not found"] }, status: :not_found
  end

  def filter_expense_by_date(expenses)
    return expenses unless params[:year].present? && params[:month].present?

    year = Integer(params[:year])
    month = Integer(params[:month])

    start_date = Date.new(year, month, 1)
    end_date = start_date.end_of_month

    expenses.where(date: start_date..end_date)
    
  end
  
  def expense_params
    params.require(:expense).permit(:description, :amount, :category_id, :date)
  end

  def format_expense(expense)
    {
      id: expense.id,
      description: expense.description,
      amount: expense.amount.to_f,
      category_id: expense.category_id,
      category: expense.category&.name,
      date: expense.date.to_s,
      created_at: expense.created_at,
      updated_at: expense.updated_at
    }
  end
end
