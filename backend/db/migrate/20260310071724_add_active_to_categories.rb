class AddActiveToCategories < ActiveRecord::Migration[7.2]
  def change
    add_column :categories, :active, :boolean, default: true, null: false
  end
end
