.class public final Lef3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lx12;


# instance fields
.field public final synthetic a:Lcv3;

.field public final synthetic b:Lov2;

.field public final synthetic c:Ly12;


# direct methods
.method public constructor <init>(Lcv3;Lov2;Ly12;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lef3;->a:Lcv3;

    .line 5
    .line 6
    iput-object p2, p0, Lef3;->b:Lov2;

    .line 7
    .line 8
    iput-object p3, p0, Lef3;->c:Ly12;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Lcom/google/android/gms/common/api/Status;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/google/android/gms/common/api/Status;->b()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object v1, p0, Lef3;->b:Lov2;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object p1, p0, Lef3;->a:Lcv3;

    .line 10
    .line 11
    invoke-virtual {p1}, Lcv3;->a()Lcf2;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    iget-object p0, p0, Lef3;->c:Ly12;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Ly12;->m(Lcf2;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {v1, p0}, Lov2;->b(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    invoke-static {p1}, Lvu3;->a(Lcom/google/android/gms/common/api/Status;)Lc7;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-virtual {v1, p0}, Lov2;->a(Ljava/lang/Exception;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method
