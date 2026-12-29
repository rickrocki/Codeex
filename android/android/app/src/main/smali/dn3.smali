.class public final Ldn3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkz1;
.implements Lfz1;
.implements Lbz1;
.implements Luz3;


# instance fields
.field public final W:Lcom/google/mlkit/common/sdkinternal/zzg;

.field public final X:Lf24;


# direct methods
.method public constructor <init>(Lcom/google/mlkit/common/sdkinternal/zzg;Lf24;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ldn3;->W:Lcom/google/mlkit/common/sdkinternal/zzg;

    .line 5
    .line 6
    iput-object p2, p0, Ldn3;->X:Lf24;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Ljv2;)V
    .locals 3

    .line 1
    new-instance v0, Lyz0;

    .line 2
    .line 3
    const/16 v1, 0x18

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, p0, p1, v1, v2}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0}, Lyz0;->run()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final b()V
    .locals 0

    .line 1
    iget-object p0, p0, Ldn3;->X:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0}, Lf24;->k()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ldn3;->X:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lf24;->j(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onFailure(Ljava/lang/Exception;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ldn3;->X:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lf24;->i(Ljava/lang/Exception;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
