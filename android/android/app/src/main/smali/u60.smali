.class public final Lu60;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lmn1;

.field public X:Lmn1;

.field public Y:Lb4;

.field public Z:Ljava/lang/Long;

.field public a0:Lmn1;

.field public b0:Lbf2;

.field public c0:B

.field public synthetic d0:Ljava/lang/Object;

.field public final synthetic e0:Lv60;

.field public f0:I


# direct methods
.method public constructor <init>(Lv60;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lu60;->e0:Lv60;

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
    .locals 13

    .line 1
    iput-object p1, p0, Lu60;->d0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lu60;->f0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lu60;->f0:I

    .line 9
    .line 10
    const/4 v10, 0x0

    .line 11
    const/4 v11, 0x0

    .line 12
    iget-object v0, p0, Lu60;->e0:Lv60;

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    const/4 v4, 0x0

    .line 18
    const/4 v5, 0x0

    .line 19
    const/4 v6, 0x0

    .line 20
    const/4 v7, 0x0

    .line 21
    const/4 v8, 0x0

    .line 22
    const/4 v9, 0x0

    .line 23
    move-object v12, p0

    .line 24
    invoke-virtual/range {v0 .. v12}, Lv60;->a(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;ILjava/lang/Long;Ljava/lang/Long;Ls60;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method
