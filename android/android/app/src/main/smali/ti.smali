.class public final Lti;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Landroidx/fragment/app/x;


# virtual methods
.method public final a()V
    .locals 2

    .line 1
    iget-object p0, p0, Lti;->a:Landroidx/fragment/app/x;

    .line 2
    .line 3
    const-string v0, "BiometricPromptCompat"

    .line 4
    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-string p0, "Unable to start authentication. Client fragment manager was null."

    .line 8
    .line 9
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    const-string v1, "androidx.biometric.BiometricFragment"

    .line 14
    .line 15
    invoke-virtual {p0, v1}, Landroidx/fragment/app/x;->D(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Lki;

    .line 20
    .line 21
    if-nez p0, :cond_1

    .line 22
    .line 23
    const-string p0, "Unable to cancel authentication. BiometricFragment not found."

    .line 24
    .line 25
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    const/4 v0, 0x3

    .line 30
    invoke-virtual {p0, v0}, Lki;->i(I)V

    .line 31
    .line 32
    .line 33
    return-void
.end method
