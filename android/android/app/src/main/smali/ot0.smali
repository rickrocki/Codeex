.class public final Lot0;
.super Ls60;


# instance fields
.field public synthetic W:Ljava/lang/Object;

.field public X:I

.field public final synthetic Y:Ltl0;

.field public Z:Ltl0;

.field public a0:Ljt0;

.field public b0:Lch2;


# direct methods
.method public constructor <init>(Ltl0;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lot0;->Y:Ltl0;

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
    iput-object p1, p0, Lot0;->W:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lot0;->X:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lot0;->X:I

    .line 9
    .line 10
    iget-object p1, p0, Lot0;->Y:Ltl0;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-virtual {p1, v0, p0}, Ltl0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
