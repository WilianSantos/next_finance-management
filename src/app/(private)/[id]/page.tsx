'use client'

import { use } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

import {
  useFinanceDebtInstallmentList,
  useFinanceDebtList,
  useFinanceTransactionGetMonthlyBalance,
  useFinanceTransactionGetMonthlyBalanceCategory,
  useFinanceTransactionGetSixMonthBalance,
  useFinanceUserSummaryList
} from '@/client/finance/finance'
import { formatPrice } from '@/lib/utils'

import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import { Progress } from '@/components/ui/progress'
import { getProgressOfPaidInstallments } from './dividas/page'
import { PieChartCustom } from '@/components/PieChartCustum'

export default function Dashboard({ params }: { params: { id: string } }) {
  const { id } = use(params)

  const { data: dataDebtList } = useFinanceDebtList()
  const { data: dataDebtInstallment } = useFinanceDebtInstallmentList()
  const { data } = useFinanceUserSummaryList()
  const { data: dataMonthlyChart } = useFinanceTransactionGetMonthlyBalance()
  const { data: dataSixMonthlyChart } =
    useFinanceTransactionGetSixMonthBalance()
  const { data: dataMonthlyChartCategory } =
    useFinanceTransactionGetMonthlyBalanceCategory()

  const userSummary = data?.[0]
  const monthlyBalance = dataMonthlyChart
  const sixMonthlyBalance = dataSixMonthlyChart
  const monthlyBalanceCategory = dataMonthlyChartCategory
  const debtList = dataDebtList?.filter((item) => item.installment_count > 1)
  const debtInstallmentList = dataDebtInstallment

  const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899']

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="grid gap-6 p-4">
        {/* Indicadores rápidos */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Saldo Atual
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="text-2xl font-bold ">
                <p
                  className={`${userSummary?.current_balance && Number(userSummary.current_balance) > 0 ? 'text-gray-900' : 'text-red-900'}`}
                >
                  {formatPrice(Number(userSummary?.current_balance))}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Receita do mês
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="text-2xl font-bold ">
                <p className="text-green-700">
                  {formatPrice(monthlyBalance?.income)}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">
                Despesa do mês
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="text-2xl font-bold ">
                <p className="text-red-700">
                  {formatPrice(monthlyBalance?.expense)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-x-auto">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Gráfico Mensal
            </CardTitle>
            <p className="text-sm text-gray-600">Receitas vs Despesas</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            {monthlyBalance?.expense && monthlyBalance.income ? (
              <PieChartCustom
                twoColor
                data={[
                  { name: 'Despesa', value: monthlyBalance.expense },
                  { name: 'Receita', value: monthlyBalance.income }
                ]}
              />
            ) : (
              <p>Sem resgistros</p>
            )}
          </CardContent>
        </Card>

        {/* Gráfico de saldo por mês */}
        <Card className="p-5 ">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Gráfico Mensal Dos Últimos 6 Meses
            </CardTitle>
            <p className="text-sm text-gray-600">Receitas vs Despesas</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sixMonthlyBalance?.balance}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line dataKey="income" stroke="#00C49F" name="Receita" />
                <Line dataKey="expense" stroke="#FF0816" name="Despesa" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de despesas por categoria */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Gráfico Mensal Dos Últimos 6 Meses
            </CardTitle>
            <p className="text-sm text-gray-600">Gasto por categoria</p>
          </CardHeader>
          <CardContent>
            {monthlyBalanceCategory?.balance &&
            monthlyBalanceCategory?.balance.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={monthlyBalanceCategory.balance}
                    dataKey="expense"
                    nameKey="name"
                    outerRadius={100}
                    label={({ name, value }) =>
                      `${name}: ${value.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}`
                    }
                  >
                    {monthlyBalanceCategory.balance.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p>Sem registros</p>
            )}
          </CardContent>
        </Card>

        {/* Progresso das dívidas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Progresso das dívidas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {debtList && debtInstallmentList ? (
                debtList.map((d) => (
                  <div key={d.id}>
                    <p className="text-sm font-medium">{d.description}</p>
                    <div className="w-full bg-gray-200 h-2 rounded-full">
                      <Progress
                        value={getProgressOfPaidInstallments(
                          d.id,
                          debtInstallmentList
                        )}
                        className="h-2"
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p>Sem registros</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
