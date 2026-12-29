.class public final Lg30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lf30;

.field public final synthetic X:Ltd2;

.field public final synthetic Y:J

.field public final synthetic Z:I

.field public final synthetic a0:I


# direct methods
.method public constructor <init>(Lf30;Ltd2;JII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lg30;->W:Lf30;

    .line 5
    .line 6
    iput-object p2, p0, Lg30;->X:Ltd2;

    .line 7
    .line 8
    iput-wide p3, p0, Lg30;->Y:J

    .line 9
    .line 10
    iput p5, p0, Lg30;->Z:I

    .line 11
    .line 12
    iput p6, p0, Lg30;->a0:I

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 7

    .line 1
    iget-object v0, p0, Lg30;->W:Lf30;

    .line 2
    .line 3
    iget-object v1, v0, Lf30;->a:Lfd2;

    .line 4
    .line 5
    iget v5, p0, Lg30;->Z:I

    .line 6
    .line 7
    iget v6, p0, Lg30;->a0:I

    .line 8
    .line 9
    iget-object v2, p0, Lg30;->X:Ltd2;

    .line 10
    .line 11
    iget-wide v3, p0, Lg30;->Y:J

    .line 12
    .line 13
    invoke-interface/range {v1 .. v6}, Lfd2;->d(Ltd2;JII)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
