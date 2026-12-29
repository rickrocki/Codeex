.class public final Lgv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lr60;


# instance fields
.field public final synthetic a:Lnu0;

.field public final synthetic b:Lr60;

.field public final synthetic c:Llg1;


# direct methods
.method public constructor <init>(Lnu0;Lr60;Llg1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgv2;->a:Lnu0;

    .line 5
    .line 6
    iput-object p2, p0, Lgv2;->b:Lr60;

    .line 7
    .line 8
    iput-object p3, p0, Lgv2;->c:Llg1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Lmv2;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lgv2;->a:Lnu0;

    .line 2
    .line 3
    iget-object v1, p0, Lgv2;->b:Lr60;

    .line 4
    .line 5
    iget-object p0, p0, Lgv2;->c:Llg1;

    .line 6
    .line 7
    :try_start_0
    new-instance v2, Ldc0;

    .line 8
    .line 9
    const/4 v3, 0x4

    .line 10
    invoke-direct {v2, v0, v1, p1, v3}, Ldc0;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, v2}, Llg1;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :catch_0
    move-exception p0

    .line 18
    new-instance p1, Lqh;

    .line 19
    .line 20
    invoke-direct {p1, p0}, Lqh;-><init>(Ljava/lang/Exception;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p1}, Lnu0;->l(Ljava/lang/Exception;)V

    .line 24
    .line 25
    .line 26
    return-void
.end method
