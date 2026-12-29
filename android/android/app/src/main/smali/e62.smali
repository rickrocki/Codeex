.class public final Le62;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:I

.field public synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Lcd0;

.field public Z:I


# direct methods
.method public constructor <init>(Lcd0;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Le62;->Y:Lcd0;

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
    .locals 1

    .line 1
    iput-object p1, p0, Le62;->X:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Le62;->Z:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Le62;->Z:I

    .line 9
    .line 10
    iget-object p1, p0, Le62;->Y:Lcd0;

    .line 11
    .line 12
    invoke-virtual {p1, p0}, Lcd0;->g(Ls60;)V

    .line 13
    .line 14
    .line 15
    sget-object p0, Lq70;->W:Lq70;

    .line 16
    .line 17
    return-object p0
.end method
