.class public final Lwp;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ls43;


# instance fields
.field public final a:B

.field public b:Les;


# direct methods
.method public constructor <init>(I)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-class v0, Landroidx/camera/extensions/internal/compat/quirk/AvoidPostviewAvailabilityCheckQuirk;

    .line 5
    .line 6
    sget-object v1, Lue0;->a:Lf82;

    .line 7
    .line 8
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    check-cast v0, Landroidx/camera/extensions/internal/compat/quirk/AvoidPostviewAvailabilityCheckQuirk;

    .line 13
    .line 14
    const-class v0, Landroidx/camera/extensions/internal/compat/quirk/AvoidCaptureProcessProgressAvailabilityCheckQuirk;

    .line 15
    .line 16
    sget-object v1, Lue0;->a:Lf82;

    .line 17
    .line 18
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Landroidx/camera/extensions/internal/compat/quirk/AvoidCaptureProcessProgressAvailabilityCheckQuirk;

    .line 23
    .line 24
    const/4 v0, 0x2

    .line 25
    const/4 v1, 0x1

    .line 26
    if-eq p1, v1, :cond_3

    .line 27
    .line 28
    const/4 v2, 0x3

    .line 29
    if-eq p1, v0, :cond_2

    .line 30
    .line 31
    const/4 v0, 0x4

    .line 32
    if-eq p1, v2, :cond_3

    .line 33
    .line 34
    if-eq p1, v0, :cond_1

    .line 35
    .line 36
    const/4 v0, 0x5

    .line 37
    if-ne p1, v0, :cond_0

    .line 38
    .line 39
    const/4 v0, 0x0

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    const-string p0, "Unavailable CameraX extension mode ("

    .line 42
    .line 43
    const-string v0, ")"

    .line 44
    .line 45
    invoke-static {p0, p1, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const/4 p0, 0x0

    .line 53
    throw p0

    .line 54
    :cond_1
    move v0, v1

    .line 55
    goto :goto_0

    .line 56
    :cond_2
    move v0, v2

    .line 57
    :cond_3
    :goto_0
    iput-byte v0, p0, Lwp;->a:B

    .line 58
    .line 59
    return-void
.end method


# virtual methods
.method public final a(Lzs;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ldt;

    .line 5
    .line 6
    invoke-interface {p1}, Ldt;->j0()Ljava/util/Set;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-byte p0, p0, Lwp;->a:B

    .line 11
    .line 12
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-interface {p1, p0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0
.end method

.method public final b()[Landroid/util/Size;
    .locals 2

    .line 1
    iget-object p0, p0, Lwp;->b:Les;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    const/4 p0, 0x1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move p0, v0

    .line 9
    :goto_0
    const-string v1, "VendorExtender#init() must be called first"

    .line 10
    .line 11
    invoke-static {v1, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    new-array p0, v0, [Landroid/util/Size;

    .line 15
    .line 16
    return-object p0
.end method

.method public final c(Lzs;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ldt;

    .line 5
    .line 6
    iget-byte v0, p0, Lwp;->a:B

    .line 7
    .line 8
    invoke-interface {p1, v0}, Ldt;->S(I)Les;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const-string v0, "VendorExtender#init() failed to initialize capabilities"

    .line 13
    .line 14
    invoke-static {p1, v0}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Lwp;->b:Les;

    .line 18
    .line 19
    return-void
.end method
