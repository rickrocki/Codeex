.class public final Ln50;
.super Lo0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final CREATOR:Landroid/os/Parcelable$Creator;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroid/os/Parcelable$Creator<",
            "Ln50;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field public final W:Ldg2;

.field public final X:Z

.field public final Y:Z

.field public final Z:[I

.field public final a0:I

.field public final b0:[I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lue3;

    .line 2
    .line 3
    const/16 v1, 0x10

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lue3;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Ln50;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>(Ldg2;ZZ[II[I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln50;->W:Ldg2;

    .line 5
    .line 6
    iput-boolean p2, p0, Ln50;->X:Z

    .line 7
    .line 8
    iput-boolean p3, p0, Ln50;->Y:Z

    .line 9
    .line 10
    iput-object p4, p0, Ln50;->Z:[I

    .line 11
    .line 12
    iput p5, p0, Ln50;->a0:I

    .line 13
    .line 14
    iput-object p6, p0, Ln50;->b0:[I

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final writeToParcel(Landroid/os/Parcel;I)V
    .locals 3

    .line 1
    const/16 v0, 0x4f45

    .line 2
    .line 3
    invoke-static {v0, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x1

    .line 8
    iget-object v2, p0, Ln50;->W:Ldg2;

    .line 9
    .line 10
    invoke-static {p1, v1, v2, p2}, Lhx3;->d(Landroid/os/Parcel;ILandroid/os/Parcelable;I)V

    .line 11
    .line 12
    .line 13
    const/4 p2, 0x2

    .line 14
    const/4 v1, 0x4

    .line 15
    invoke-static {p1, p2, v1}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 16
    .line 17
    .line 18
    iget-boolean p2, p0, Ln50;->X:Z

    .line 19
    .line 20
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 21
    .line 22
    .line 23
    const/4 p2, 0x3

    .line 24
    invoke-static {p1, p2, v1}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 25
    .line 26
    .line 27
    iget-boolean p2, p0, Ln50;->Y:Z

    .line 28
    .line 29
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 30
    .line 31
    .line 32
    iget-object p2, p0, Ln50;->Z:[I

    .line 33
    .line 34
    if-eqz p2, :cond_0

    .line 35
    .line 36
    invoke-static {v1, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeIntArray([I)V

    .line 41
    .line 42
    .line 43
    invoke-static {v2, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 44
    .line 45
    .line 46
    :cond_0
    const/4 p2, 0x5

    .line 47
    invoke-static {p1, p2, v1}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 48
    .line 49
    .line 50
    iget p2, p0, Ln50;->a0:I

    .line 51
    .line 52
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 53
    .line 54
    .line 55
    iget-object p0, p0, Ln50;->b0:[I

    .line 56
    .line 57
    if-eqz p0, :cond_1

    .line 58
    .line 59
    const/4 p2, 0x6

    .line 60
    invoke-static {p2, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 61
    .line 62
    .line 63
    move-result p2

    .line 64
    invoke-virtual {p1, p0}, Landroid/os/Parcel;->writeIntArray([I)V

    .line 65
    .line 66
    .line 67
    invoke-static {p2, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 68
    .line 69
    .line 70
    :cond_1
    invoke-static {v0, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 71
    .line 72
    .line 73
    return-void
.end method
