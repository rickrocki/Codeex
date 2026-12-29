.class public final Lif3;
.super Lo0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final CREATOR:Landroid/os/Parcelable$Creator;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroid/os/Parcelable$Creator<",
            "Lif3;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field public final W:I

.field public final X:Landroid/os/IBinder;

.field public final Y:Li50;

.field public final Z:Z

.field public final a0:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lue3;

    .line 2
    .line 3
    const/4 v1, 0x5

    .line 4
    invoke-direct {v0, v1}, Lue3;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lif3;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(ILandroid/os/IBinder;Li50;ZZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lif3;->W:I

    .line 5
    .line 6
    iput-object p2, p0, Lif3;->X:Landroid/os/IBinder;

    .line 7
    .line 8
    iput-object p3, p0, Lif3;->Y:Li50;

    .line 9
    .line 10
    iput-boolean p4, p0, Lif3;->Z:Z

    .line 11
    .line 12
    iput-boolean p5, p0, Lif3;->a0:Z

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 5

    .line 1
    if-eqz p1, :cond_5

    .line 2
    .line 3
    if-eq p0, p1, :cond_4

    .line 4
    .line 5
    instance-of v0, p1, Lif3;

    .line 6
    .line 7
    if-eqz v0, :cond_5

    .line 8
    .line 9
    check-cast p1, Lif3;

    .line 10
    .line 11
    iget-object v0, p0, Lif3;->Y:Li50;

    .line 12
    .line 13
    iget-object v1, p1, Lif3;->Y:Li50;

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Li50;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_5

    .line 20
    .line 21
    const/4 v0, 0x3

    .line 22
    const-string v1, "com.google.android.gms.common.internal.IAccountAccessor"

    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    iget-object p0, p0, Lif3;->X:Landroid/os/IBinder;

    .line 26
    .line 27
    if-nez p0, :cond_0

    .line 28
    .line 29
    move-object v3, v2

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    sget v3, Lr1;->e:I

    .line 32
    .line 33
    invoke-interface {p0, v1}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    instance-of v4, v3, Lx91;

    .line 38
    .line 39
    if-eqz v4, :cond_1

    .line 40
    .line 41
    check-cast v3, Lx91;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    new-instance v3, Lh24;

    .line 45
    .line 46
    invoke-direct {v3, p0, v1, v0}, Lmd3;-><init>(Landroid/os/IBinder;Ljava/lang/String;B)V

    .line 47
    .line 48
    .line 49
    :goto_0
    iget-object p0, p1, Lif3;->X:Landroid/os/IBinder;

    .line 50
    .line 51
    if-eqz p0, :cond_3

    .line 52
    .line 53
    sget p1, Lr1;->e:I

    .line 54
    .line 55
    invoke-interface {p0, v1}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    instance-of v2, p1, Lx91;

    .line 60
    .line 61
    if-eqz v2, :cond_2

    .line 62
    .line 63
    move-object v2, p1

    .line 64
    check-cast v2, Lx91;

    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_2
    new-instance v2, Lh24;

    .line 68
    .line 69
    invoke-direct {v2, p0, v1, v0}, Lmd3;-><init>(Landroid/os/IBinder;Ljava/lang/String;B)V

    .line 70
    .line 71
    .line 72
    :cond_3
    :goto_1
    invoke-static {v3, v2}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    if-eqz p0, :cond_5

    .line 77
    .line 78
    :cond_4
    const/4 p0, 0x1

    .line 79
    return p0

    .line 80
    :cond_5
    const/4 p0, 0x0

    .line 81
    return p0
.end method

.method public final writeToParcel(Landroid/os/Parcel;I)V
    .locals 4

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
    const/4 v2, 0x4

    .line 9
    invoke-static {p1, v1, v2}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 10
    .line 11
    .line 12
    iget v1, p0, Lif3;->W:I

    .line 13
    .line 14
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeInt(I)V

    .line 15
    .line 16
    .line 17
    iget-object v1, p0, Lif3;->X:Landroid/os/IBinder;

    .line 18
    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    const/4 v3, 0x2

    .line 22
    invoke-static {v3, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeStrongBinder(Landroid/os/IBinder;)V

    .line 27
    .line 28
    .line 29
    invoke-static {v3, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 30
    .line 31
    .line 32
    :cond_0
    const/4 v1, 0x3

    .line 33
    iget-object v3, p0, Lif3;->Y:Li50;

    .line 34
    .line 35
    invoke-static {p1, v1, v3, p2}, Lhx3;->d(Landroid/os/Parcel;ILandroid/os/Parcelable;I)V

    .line 36
    .line 37
    .line 38
    invoke-static {p1, v2, v2}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 39
    .line 40
    .line 41
    iget-boolean p2, p0, Lif3;->Z:Z

    .line 42
    .line 43
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 44
    .line 45
    .line 46
    const/4 p2, 0x5

    .line 47
    invoke-static {p1, p2, v2}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 48
    .line 49
    .line 50
    iget-boolean p0, p0, Lif3;->a0:Z

    .line 51
    .line 52
    invoke-virtual {p1, p0}, Landroid/os/Parcel;->writeInt(I)V

    .line 53
    .line 54
    .line 55
    invoke-static {v0, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 56
    .line 57
    .line 58
    return-void
.end method
