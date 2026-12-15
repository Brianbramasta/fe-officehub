import { OfficeHubHeader } from '../components/OfficeHubHeader';
import { OfficeHubFooter } from '../components/OfficeHubFooter';
import { HomeView } from '../components/HomeView';
import { DetailView } from '../components/DetailView';
import { LoginView } from '../components/LoginView';
import { AdminView } from '../components/AdminView';
import { AnnouncementFormModal } from '../components/AnnouncementFormModal';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal';
import { useOfficeHubController } from '../hooks/useOfficeHubController';

export function OfficeHubPage() {
  const controller = useOfficeHubController();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
      <OfficeHubHeader
        isAdminLoggedIn={controller.isAdminLoggedIn}
        isAdminView={controller.view === 'admin'}
        onHome={controller.goHome}
        onLogin={controller.openLogin}
        onToggleAdminView={controller.toggleAdminView}
        onLogout={controller.handleLogout}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {controller.view === 'home' && (
          <HomeView
            announcements={controller.announcements}
            searchQuery={controller.searchQuery}
            selectedCategory={controller.selectedCategory}
            isLoading={controller.isLoading}
            error={controller.error}
            onSearchChange={controller.setSearchQuery}
            onCategoryChange={controller.setSelectedCategory}
            onResetFilters={controller.resetFilters}
            onOpenDetail={controller.openDetail}
          />
        )}
        {controller.view === 'detail' && controller.selectedItem && (
          <DetailView
            item={controller.selectedItem}
            isAdminLoggedIn={controller.isAdminLoggedIn}
            onBack={controller.goHome}
            onCopy={() => void controller.copyContent(controller.selectedItem!)}
            onEdit={() => controller.openForm(controller.selectedItem)}
          />
        )}
        {controller.view === 'login' && (
          <LoginView
            loginError={controller.loginError}
            onLogin={controller.handleLogin}
            onCancel={controller.goHome}
          />
        )}
        {controller.view === 'admin' && controller.isAdminLoggedIn && (
          <AdminView
            items={controller.announcements}
            searchQuery={controller.adminSearch}
            onSearchChange={controller.setAdminSearch}
            onCreate={() => controller.openForm()}
            onEdit={controller.openForm}
            onDelete={(item) => controller.openDelete(item.id)}
            onTogglePin={(item) => void controller.togglePin(item)}
          />
        )}
      </main>

      <OfficeHubFooter />

      {controller.formOpen && (
        <AnnouncementFormModal
          isEditing={controller.editingId !== null}
          title={controller.formTitle}
          category={controller.formCategory}
          content={controller.formContent}
          isPinned={controller.formPinned}
          onTitleChange={controller.setFormTitle}
          onCategoryChange={controller.setFormCategory}
          onContentChange={controller.setFormContent}
          onPinnedChange={controller.setFormPinned}
          onClose={controller.closeForm}
          onSubmit={(event) => void controller.saveAnnouncement(event)}
        />
      )}

      {controller.deleteId !== null && controller.deleteItem && (
        <DeleteConfirmationModal
          title={controller.deleteItem.title}
          onClose={controller.closeDelete}
          onConfirm={() => void controller.confirmDelete()}
        />
      )}

      {controller.toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          {controller.toast}
        </div>
      )}
    </div>
  );
}
