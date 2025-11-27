import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast, Toaster } from "react-hot-toast";
import { User, Lock, CreditCard, Shield } from "lucide-react";
import * as authService from "../../services/authService";

// Profile schema
const profileSchema = z.object({
    username: z.string().min(3, "Username deve ter ao menos 3 caracteres"),
    displayName: z.string().optional(),
    website: z.string().url().or(z.literal("")).optional(),
    twitter: z.string().optional(),
    mastodon: z.string().optional(),
    bluesky: z.string().optional(),
    threads: z.string().optional(),
    bio: z.string().max(1000).optional(),
});

// Password schema
const passwordSchema = z
    .object({
        currentPassword: z.string().min(6, "Informe a senha atual"),
        newPassword: z.string().min(6, "Nova senha deve ter ao menos 6 caracteres"),
        confirmPassword: z.string().min(6, "Confirmação da senha deve ter ao menos 6 caracteres"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "As senhas devem coincidir",
        path: ["confirmPassword"],
    });

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile");
    const [user, setUser] = useState(() => authService.getUser() || {});
    const [preferences, setPreferences] = useState({
        showNsfw: !!user.showNsfw,
        darkTheme: !!user.darkTheme,
        preferMarkdown: !!user.preferMarkdown,
    });
    const [profileImagePreview, setProfileImagePreview] = useState(user.avatar || "");
    const fileInputRef = useRef(null);

    // Configurações de imagem
    const MAX_IMAGE_SIZE_MB = 3;
    const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

    // Profile form
    const profileForm = useForm({
        resolver: zodResolver(profileSchema),
        mode: "all",
        defaultValues: {
            username: user.username || "",
            displayName: user.displayName || "",
            website: user.website || "",
            twitter: user.twitter || "",
            mastodon: user.mastodon || "",
            bluesky: user.bluesky || "",
            threads: user.threads || "",
            bio: user.bio || "",
        },
    });

    // Password form
    const passwordForm = useForm({
        resolver: zodResolver(passwordSchema),
        mode: "all",
    });

    const syncUserState = () => {
        const u = authService.getUser() || {};
        setUser(u);
        profileForm.reset({
            username: u.username || "",
            displayName: u.displayName || "",
            website: u.website || "",
            twitter: u.twitter || "",
            mastodon: u.mastodon || "",
            bluesky: u.bluesky || "",
            threads: u.threads || "",
            bio: u.bio || "",
        });
        setProfileImagePreview(u.avatar || "");
        setPreferences({
            showNsfw: !!u.showNsfw,
            darkTheme: !!u.darkTheme,
            preferMarkdown: !!u.preferMarkdown,
        });
    };

    useEffect(() => {
        syncUserState();
    }, []);

    const saveUserMerge = (partial) => {
        const updated = { ...authService.getUser(), ...partial };
        authService.createUser(updated);
        setUser(updated);
        return updated;
    };

    const errorFor = (form, name) => {
        const err = form.formState.errors[name];
        return err ? <span className="text-xs text-red-500 mt-1">{err.message}</span> : null;
    };

    const onSaveProfile = (data) => {
        saveUserMerge(data);
        toast.success("Perfil salvo com sucesso!");
        syncUserState();
    };

    const onProfileImage = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            toast.error("Formato não suportado! Envie JPEG, PNG ou WEBP.");
            return;
        }

        if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
            toast.error(`Arquivo muito grande! Tamanho máximo: ${MAX_IMAGE_SIZE_MB}MB.`);
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            setProfileImagePreview(dataUrl);
            saveUserMerge({ avatar: dataUrl });
            toast.success("Imagem de perfil atualizada!");
        };

        reader.readAsDataURL(file);
    };

    const onSavePassword = (data) => {
        toast.success("Senha alterada com sucesso!");
        passwordForm.reset();
    };

    const handlePreferenceToggle = (key) => {
        const next = { ...preferences, [key]: !preferences[key] };
        setPreferences(next);
        saveUserMerge(next);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6 lg:p-12">
            <Toaster position="top-right" />
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
                {/* Sidebar */}
                <aside className="bg-white rounded-lg shadow p-6 lg:w-64 flex-shrink-0">
                    <h2 className="text-xl font-semibold mb-6">Account Settings</h2>
                    <div className="flex flex-col space-y-2">
                        {["profile", "password", "2fa", "billing"].map((tab) => {
                            const icons = { profile: <User />, password: <Lock />, "2fa": <Shield />, billing: <CreditCard /> };
                            const labels = { profile: "Profile", password: "Password", "2fa": "2FA", billing: "Billing" };
                            return (
                                <button
                                    key={tab}
                                    className={`flex  cursor-pointer items-center gap-2 px-4 py-2 rounded hover:bg-gray-100 transition ${activeTab === tab ? "bg-gray-100 font-semibold" : ""}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {icons[tab]} {labels[tab]}
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col gap-6">
                    {/* Profile Tab */}
                    {activeTab === "profile" && (
                        <div className="bg-white p-6 rounded-lg shadow space-y-6">
                            <h3 className="text-2xl font-semibold">Profile Settings</h3>
                            <p className="text-sm text-gray-500">Atualize suas informações pessoais e perfil.</p>

                            <form onSubmit={profileForm.handleSubmit(onSaveProfile)} className="grid gap-6 sm:grid-cols-2">
                                {["username", "displayName", "website", "twitter", "mastodon", "bluesky", "threads"].map((field) => (
                                    <div key={field} className="flex flex-col">
                                        <label className="font-medium mb-1">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                        <input
                                            {...profileForm.register(field)}
                                            type="text"
                                            className={`input input-bordered w-full ${profileForm.formState.errors[field] ? "border-red-500" : ""}`}
                                            placeholder={`Enter your ${field}`}
                                        />
                                        {errorFor(profileForm, field)}
                                    </div>
                                ))}

                                {/* Bio */}
                                <div className="sm:col-span-2 flex flex-col">
                                    <label className="font-medium mb-1">Bio</label>
                                    <textarea
                                        {...profileForm.register("bio")}
                                        placeholder="Tell people about yourself..."
                                        className={`textarea textarea-bordered w-full h-32 ${profileForm.formState.errors.bio ? "border-red-500" : ""}`}
                                    />
                                    {errorFor(profileForm, "bio")}
                                </div>

                                {/* Profile Image */}
                                <div className="sm:col-span-2 flex items-center gap-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                                    {/* Avatar */}
                                    <div>
                                        <img
                                            src={profileImagePreview || "/default-avatar.png"}
                                            alt="Avatar"
                                            className="w-28 h-28 rounded-full object-cover border shadow-sm"
                                        />
                                    </div>

                                    {/* Upload Area */}
                                    <div className="flex flex-col gap-2">
                                        <p className="font-medium text-gray-700">Foto do Perfil</p>

                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="px-4 py-2 bg-white border rounded-lg shadow-sm hover:bg-gray-100 transition text-sm font-medium"
                                        >
                                            Escolher imagem
                                        </button>

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept={ALLOWED_IMAGE_TYPES.join(",")}
                                            onChange={onProfileImage}
                                            className="hidden"
                                        />

                                        <p className="text-xs text-gray-500">
                                            Tipos permitidos: JPG, PNG, WEBP — Máximo {MAX_IMAGE_SIZE_MB}MB
                                        </p>
                                    </div>
                                </div>
                            </form>

                            <div className="flex justify-end gap-3 mt-4">
                                <button onClick={profileForm.handleSubmit(onSaveProfile)} className="btn btn-primary">
                                    Save Changes
                                </button>
                                <button onClick={syncUserState} className="btn btn-ghost">
                                    Reset
                                </button>
                            </div>

                            {/* Preferences */}
                            <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-sm">
                                <h4 className="font-semibold mb-2">Preferences</h4>
                                <div className="flex flex-col gap-3">
                                    {Object.entries(preferences).map(([key, value]) => (
                                        <label key={key} className="flex items-center gap-3">
                                            <input type="checkbox" checked={value} onChange={() => handlePreferenceToggle(key)} className="checkbox" />
                                            {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Password Tab */}
                    {activeTab === "password" && (
                        <div className="bg-white p-6 rounded-lg shadow space-y-6">
                            <h3 className="text-2xl font-semibold">Change Password</h3>
                            <form onSubmit={passwordForm.handleSubmit(onSavePassword)} className="grid gap-6 sm:grid-cols-2">
                                {["currentPassword", "newPassword", "confirmPassword"].map((field) => (
                                    <div key={field} className="flex flex-col">
                                        {/* Label amigável */}
                                        <label className="font-medium mb-1">
                                            {field === "currentPassword" ? "Current Password" :
                                                field === "newPassword" ? "New Password" : "Confirm Password"}
                                        </label>

                                        <input
                                            {...passwordForm.register(field)}
                                            type="password"
                                            className={`input input-bordered w-full ${passwordForm.formState.errors[field] ? "border-red-500" : ""}`}
                                        />
                                        {errorFor(passwordForm, field)}
                                    </div>
                                ))}

                                <div className="sm:col-span-2 flex gap-3">
                                    <button type="submit" className="btn btn-primary">
                                        Change Password
                                    </button>
                                    <button type="button" className="btn btn-ghost" onClick={() => passwordForm.reset()}>
                                        Reset
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* 2FA Tab */}
                    {activeTab === "2fa" && (
                        <div className="bg-white p-6 rounded-lg shadow space-y-3">
                            <h3 className="text-2xl font-semibold">Two-Factor Authentication</h3>
                            <p>Configure 2FA aqui. (Exemplo de toggle)</p>
                        </div>
                    )}

                    {/* Billing Tab */}
                    {activeTab === "billing" && (
                        <div className="bg-white p-6 rounded-lg shadow space-y-3">
                            <h3 className="text-2xl font-semibold">Billing</h3>
                            <p>Endereço e informações de cartão podem ser gerenciados aqui.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
