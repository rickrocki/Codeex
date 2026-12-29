.class public final Llm;
.super Ltv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:Lmm;


# direct methods
.method public constructor <init>(Lmm;Lcn2;)V
    .locals 0

    .line 1
    iput-object p1, p0, Llm;->W:Lmm;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Ltv0;-><init>(Lcn2;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 3

    .line 1
    iget-object v0, p0, Llm;->W:Lmm;

    .line 2
    .line 3
    iget-object v0, v0, Lmm;->e:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Lnm;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Llm;->W:Lmm;

    .line 9
    .line 10
    iget-boolean v2, v1, Lmm;->a:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    monitor-exit v0

    .line 15
    return-void

    .line 16
    :cond_0
    const/4 v2, 0x1

    .line 17
    :try_start_1
    iput-boolean v2, v1, Lmm;->a:Z

    .line 18
    .line 19
    iget-object v1, v1, Lmm;->e:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v1, Lnm;

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 24
    .line 25
    .line 26
    monitor-exit v0

    .line 27
    invoke-super {p0}, Ltv0;->close()V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Llm;->W:Lmm;

    .line 31
    .line 32
    iget-object p0, p0, Lmm;->d:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast p0, Lsf0;

    .line 35
    .line 36
    invoke-virtual {p0}, Lsf0;->e()V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    monitor-exit v0

    .line 42
    throw p0
.end method
