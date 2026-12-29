.class public final Luf3;
.super Llf3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:Landroid/content/Context;

.field public final synthetic f:Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

.field public final synthetic g:Lvf3;


# direct methods
.method public constructor <init>(Lvf3;Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)V
    .locals 0

    .line 1
    iput-object p2, p0, Luf3;->e:Landroid/content/Context;

    .line 2
    .line 3
    iput-object p3, p0, Luf3;->f:Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 4
    .line 5
    iput-object p1, p0, Luf3;->g:Lvf3;

    .line 6
    .line 7
    invoke-direct {p0}, Llf3;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final g(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V
    .locals 3

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    iget-object v0, p0, Luf3;->e:Landroid/content/Context;

    .line 4
    .line 5
    iget-object v1, p0, Luf3;->f:Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 6
    .line 7
    invoke-static {v0}, Lag3;->T(Landroid/content/Context;)Lag3;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    monitor-enter v0

    .line 12
    :try_start_0
    iget-object v2, v0, Lag3;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v2, Lep2;

    .line 15
    .line 16
    invoke-virtual {v2, p1, v1}, Lep2;->c(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)V

    .line 17
    .line 18
    .line 19
    iput-object p1, v0, Lag3;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    iput-object v1, v0, Lag3;->Z:Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    monitor-exit v0

    .line 24
    goto :goto_1

    .line 25
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 26
    throw p0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    :goto_1
    iget-object p0, p0, Luf3;->g:Lvf3;

    .line 30
    .line 31
    new-instance v0, Ln11;

    .line 32
    .line 33
    invoke-direct {v0, p1, p2}, Ln11;-><init>(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Lcom/google/android/gms/common/api/Status;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, v0}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method
