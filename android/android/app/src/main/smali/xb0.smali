.class public final Lxb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhc1;


# instance fields
.field public final a:Lic3;

.field public final b:Lz22;

.field public final c:Lwb0;

.field public final d:Ljava/util/HashMap;


# direct methods
.method public constructor <init>(Lic3;Lz22;Ljava/util/HashMap;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lwb0;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lwb0;-><init>(Lxb0;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lxb0;->c:Lwb0;

    .line 10
    .line 11
    iput-object p1, p0, Lxb0;->a:Lic3;

    .line 12
    .line 13
    iput-object p2, p0, Lxb0;->b:Lz22;

    .line 14
    .line 15
    iput-object p3, p0, Lxb0;->d:Ljava/util/HashMap;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final a(Ldl0;ILce1;Lgc1;)Lu10;
    .locals 2

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ldl0;->z()V

    .line 5
    .line 6
    .line 7
    iget-object v0, p1, Ldl0;->X:Ljc1;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Ljc1;->c:Ljc1;

    .line 12
    .line 13
    if-ne v0, v1, :cond_1

    .line 14
    .line 15
    :cond_0
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    sget-object v0, Lkc1;->d:Lkotlin/Lazy;

    .line 22
    .line 23
    :try_start_0
    invoke-static {v1}, Lqy0;->b(Ljava/io/InputStream;)Ljc1;

    .line 24
    .line 25
    .line 26
    move-result-object v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    iput-object v0, p1, Ldl0;->X:Ljc1;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :catch_0
    move-exception p0

    .line 31
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    throw p0

    .line 36
    :cond_1
    :goto_0
    iget-object v1, p0, Lxb0;->d:Ljava/util/HashMap;

    .line 37
    .line 38
    invoke-virtual {v1, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    check-cast v0, Lhc1;

    .line 43
    .line 44
    if-eqz v0, :cond_2

    .line 45
    .line 46
    invoke-interface {v0, p1, p2, p3, p4}, Lhc1;->a(Ldl0;ILce1;Lgc1;)Lu10;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0

    .line 51
    :cond_2
    iget-object p0, p0, Lxb0;->c:Lwb0;

    .line 52
    .line 53
    invoke-virtual {p0, p1, p2, p3, p4}, Lwb0;->a(Ldl0;ILce1;Lgc1;)Lu10;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method

.method public final b(Ldl0;Lgc1;)Llb0;
    .locals 2

    .line 1
    iget-object p0, p0, Lxb0;->b:Lz22;

    .line 2
    .line 3
    iget-object p2, p2, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 4
    .line 5
    invoke-interface {p0, p1, p2}, Lz22;->e(Ldl0;Landroid/graphics/Bitmap$Config;)Lx10;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    :try_start_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    sget-object p2, Lce1;->d:Lce1;

    .line 13
    .line 14
    invoke-virtual {p1}, Ldl0;->z()V

    .line 15
    .line 16
    .line 17
    iget v0, p1, Ldl0;->Y:I

    .line 18
    .line 19
    invoke-virtual {p1}, Ldl0;->z()V

    .line 20
    .line 21
    .line 22
    iget p1, p1, Ldl0;->Z:I

    .line 23
    .line 24
    sget v1, Llb0;->e0:I

    .line 25
    .line 26
    new-instance v1, Llb0;

    .line 27
    .line 28
    invoke-direct {v1, p0, p2, v0, p1}, Llb0;-><init>(Lx10;Lce1;II)V

    .line 29
    .line 30
    .line 31
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 32
    .line 33
    const-string p2, "is_rounded"

    .line 34
    .line 35
    sget-object v0, Lch;->Y:Ljava/util/HashSet;

    .line 36
    .line 37
    invoke-virtual {v0, p2}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_0

    .line 42
    .line 43
    iget-object v0, v1, Lch;->W:Ljava/util/HashMap;

    .line 44
    .line 45
    invoke-virtual {v0, p2, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    .line 47
    .line 48
    :cond_0
    invoke-virtual {p0}, Lx10;->close()V

    .line 49
    .line 50
    .line 51
    return-object v1

    .line 52
    :catchall_0
    move-exception p1

    .line 53
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 54
    .line 55
    .line 56
    throw p1
.end method
