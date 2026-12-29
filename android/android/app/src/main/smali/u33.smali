.class public final Lu33;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public synthetic W:Ljava/lang/Object;

.field public final synthetic X:Lw33;

.field public Y:I


# direct methods
.method public constructor <init>(Lw33;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lu33;->X:Lw33;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Ls60;-><init>(Lq60;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iput-object p1, p0, Lu33;->W:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lu33;->Y:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lu33;->Y:I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    const-wide/16 v0, 0x0

    .line 12
    .line 13
    iget-object v2, p0, Lu33;->X:Lw33;

    .line 14
    .line 15
    invoke-virtual {v2, p1, v0, v1, p0}, Lw33;->b(Ljava/util/List;JLs60;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
