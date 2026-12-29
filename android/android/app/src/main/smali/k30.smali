.class public final Lk30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lf30;

.field public final synthetic X:Ltd2;

.field public final synthetic Y:J


# direct methods
.method public constructor <init>(Lf30;Ltd2;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lk30;->W:Lf30;

    .line 5
    .line 6
    iput-object p2, p0, Lk30;->X:Ltd2;

    .line 7
    .line 8
    iput-wide p3, p0, Lk30;->Y:J

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-object v0, p0, Lk30;->W:Lf30;

    .line 2
    .line 3
    iget-object v0, v0, Lf30;->a:Lfd2;

    .line 4
    .line 5
    iget-object v1, p0, Lk30;->X:Ltd2;

    .line 6
    .line 7
    iget-wide v2, p0, Lk30;->Y:J

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Lfd2;->j(Ltd2;J)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
