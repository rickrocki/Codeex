.class public final Lpe3;
.super Lae3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final b:Lnv2;

.field public final c:Lov2;

.field public final d:Lhw1;


# direct methods
.method public constructor <init>(ILnv2;Lov2;Lhw1;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lxe3;-><init>(I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lpe3;->c:Lov2;

    .line 5
    .line 6
    iput-object p2, p0, Lpe3;->b:Lnv2;

    .line 7
    .line 8
    iput-object p4, p0, Lpe3;->d:Lhw1;

    .line 9
    .line 10
    const/4 p0, 0x2

    .line 11
    if-ne p1, p0, :cond_0

    .line 12
    .line 13
    iget-boolean p0, p2, Lnv2;->b:Z

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    const-string p0, "Best-effort write calls cannot pass methods that should auto-resolve missing features."

    .line 18
    .line 19
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    throw p0

    .line 24
    :cond_0
    return-void
.end method


# virtual methods
.method public final a(Lcom/google/android/gms/common/api/Status;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lpe3;->d:Lhw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {p1}, Lvu3;->a(Lcom/google/android/gms/common/api/Status;)Lc7;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object p0, p0, Lpe3;->c:Lov2;

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lov2;->c(Ljava/lang/Exception;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final b(Ljava/lang/RuntimeException;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lpe3;->c:Lov2;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lov2;->c(Ljava/lang/Exception;)Z

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c(Lwd3;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lpe3;->c:Lov2;

    .line 2
    .line 3
    :try_start_0
    iget-object v1, p0, Lpe3;->b:Lnv2;

    .line 4
    .line 5
    iget-object p1, p1, Lwd3;->e:Lw6;

    .line 6
    .line 7
    iget-object v1, v1, Lnv2;->d:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v1, Lnv2;

    .line 10
    .line 11
    iget-object v1, v1, Lnv2;->d:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v1, Lyc2;

    .line 14
    .line 15
    invoke-interface {v1, p1, v0}, Lyc2;->accept(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_0
    .catch Landroid/os/DeadObjectException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Landroid/os/RemoteException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :catch_0
    move-exception p0

    .line 20
    invoke-virtual {v0, p0}, Lov2;->c(Ljava/lang/Exception;)Z

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :catch_1
    move-exception p1

    .line 25
    invoke-static {p1}, Lxe3;->e(Landroid/os/RemoteException;)Lcom/google/android/gms/common/api/Status;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p0, p1}, Lpe3;->a(Lcom/google/android/gms/common/api/Status;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :catch_2
    move-exception p0

    .line 34
    throw p0
.end method

.method public final d(Ltk2;Z)V
    .locals 2

    .line 1
    invoke-static {p2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    iget-object v0, p1, Ltk2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v0, Ljava/util/Map;

    .line 8
    .line 9
    iget-object p0, p0, Lpe3;->c:Lov2;

    .line 10
    .line 11
    invoke-interface {v0, p0, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    iget-object p2, p0, Lov2;->a:Lf24;

    .line 15
    .line 16
    new-instance v0, Ltk2;

    .line 17
    .line 18
    const/16 v1, 0xb

    .line 19
    .line 20
    invoke-direct {v0, p1, p0, v1}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p2, v0}, Lf24;->a(Lcz1;)Lf24;

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public final f(Lwd3;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lpe3;->b:Lnv2;

    .line 2
    .line 3
    iget-boolean p0, p0, Lnv2;->b:Z

    .line 4
    .line 5
    return p0
.end method

.method public final g(Lwd3;)[Lrq0;
    .locals 0

    .line 1
    iget-object p0, p0, Lpe3;->b:Lnv2;

    .line 2
    .line 3
    iget-object p0, p0, Lnv2;->a:[Lrq0;

    .line 4
    .line 5
    return-object p0
.end method
